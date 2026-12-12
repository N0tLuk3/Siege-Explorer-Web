<?php
// List of the maps in the GitHub map repo, for the page. The list is kept in data/maps.json and
// renewed every maps_refresh_minutes. Only the small map.json files pass through this server; the
// browser loads the map parts straight from GitHub.
require __DIR__ . '/common.php';

$c = config();
$file = DATA_DIR . '/maps.json';
$read = function (string $f): ?array {
    $j = is_file($f) ? json_decode((string) file_get_contents($f), true) : null;
    return is_array($j) && isset($j['commit'], $j['maps']) ? $j : null;
};
// first run: start from the list that was uploaded with the site
$list = $read($file) ?? $read(__DIR__ . '/../maps.json');
if ($list !== null && ($list['repo'] ?? '') !== $c['maps_repo']) $list = null;

if (is_file(DATA_DIR . '/limits.php')) update_data('limits', 'drop_old_hits');

if ($list === null || time() >= ($list['next_check'] ?? 0)) {
    if (!is_dir(DATA_DIR)) @mkdir(DATA_DIR, 0700, true);
    $lock = @fopen(DATA_DIR . '/maps.lock', 'c');
    // one visitor renews the list, the others get the old one meanwhile
    if ($lock && flock($lock, $list === null ? LOCK_EX : LOCK_EX | LOCK_NB)) {
        $list = $read($file) ?? $list;
        if ($list === null || time() >= ($list['next_check'] ?? 0)) {
            $new = renew($c, $list);
            $wait = $new === null ? 5 : max(1, (int) $c['maps_refresh_minutes']);
            $list = $new ?? $list;
            if ($list !== null) {
                $list['next_check'] = time() + 60 * $wait;
                $tmp = $file . '.tmp';
                if (@file_put_contents($tmp, json_encode($list, JSON_UNESCAPED_SLASHES)) !== false) @rename($tmp, $file);
            }
        }
        flock($lock, LOCK_UN);
    }
}
if ($list === null) send_json(['error' => 'map list not available'], 503);
unset($list['next_check']);
send_json($list);

function github(array $c, string $path, string $accept): ?string
{
    $h = ["Accept: $accept", 'X-GitHub-Api-Version: 2022-11-28'];
    $url = "{$c['github_api']}/repos/{$c['maps_repo']}/$path";
    if (token($c) !== '') {
        // signed in the limit is higher; an expired token must not stop the list
        [$s, $b] = http($url, [...$h, 'Authorization: Bearer ' . token($c)]);
        if ($s === 200) return $b;
    }
    [$s, $b] = http($url, $h);
    if ($s !== 200) error_log("siege-explorer: GitHub answered $s for $path");
    return $s === 200 ? $b : null;
}

/** The current list, or null when GitHub cannot be read completely. */
function renew(array $c, ?array $old): ?array
{
    $commit = trim((string) github($c, 'commits/HEAD', 'application/vnd.github.sha'));
    if (!preg_match('/^[0-9a-f]{40}$/', $commit)) return null;
    if ($old !== null && $old['commit'] === $commit) return $old;
    $tree = json_decode((string) github($c, "git/trees/$commit?recursive=1", 'application/vnd.github+json'), true);
    if (!isset($tree['tree']) || !empty($tree['truncated'])) return null;

    // a map is any folder with a map.json, at any depth (Y1S0/pvp01_house_v2)
    $dirs = [];
    foreach ($tree['tree'] as $e) {
        if ($e['type'] !== 'blob' || ($i = strrpos($e['path'], '/')) === false) continue;
        $dirs[substr($e['path'], 0, $i)][substr($e['path'], $i + 1)] = $e['sha'];
    }
    $dirs = array_filter($dirs, fn($f) => isset($f['map.json']));
    $known = [];
    foreach ($old['maps'] ?? [] as $m) $known[$m['sha']] = $m['man'];

    $base = "{$c['github_raw']}/{$c['maps_repo']}/$commit/";
    $urls = [];
    foreach ($dirs as $dir => $files) {
        if (!isset($known[$files['map.json']])) $urls[$dir] = $base . implode('/', array_map('rawurlencode', explode('/', (string) $dir))) . '/map.json';
    }
    $texts = http_many($urls);
    if (count($texts) < count($urls)) return null; // some did not load: keep the old list, try again soon
    $maps = [];
    foreach ($dirs as $dir => $files) {
        $man = $known[$files['map.json']] ?? json_decode($texts[$dir], true);
        if (!is_array($man)) continue;
        $season = preg_match('#(?:^|/)(Y\d+S\d+)/[^/]+$#', (string) $dir, $m) ? $m[1] : '';
        $maps[] = ['dir' => (string) $dir, 'sha' => $files['map.json'], 'version' => ($man['version'] ?? '') ?: $season, 'man' => $man, 'files' => array_map('strval', array_keys($files))];
    }
    return ['repo' => $c['maps_repo'], 'commit' => $commit, 'base' => $base, 'maps' => $maps];
}
