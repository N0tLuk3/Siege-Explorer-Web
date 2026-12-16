<?php
// Shared by maps.php and report.php. Settings come from config.php (copy of config.example.php).
declare(strict_types=1);
ini_set('display_errors', '0');

const DATA_DIR = __DIR__ . '/data';

function config(): array
{
    $c = is_file(__DIR__ . '/config.php') ? require __DIR__ . '/config.php' : [];
    return (is_array($c) ? $c : []) + [
        'github_token' => '',
        'maps_repo' => 'N0tLuk3/Siege-Maps',
        'issues_repo' => 'N0tLuk3/Siege-Explorer-Web',
        'reports_per_hour' => 5,
        'maps_refresh_minutes' => 30,
        // labels visitors may add to a report (they must exist in the issues repo)
        'report_labels' => ['visual', 'accessibility', 'documentation', 'question'],
        'github_api' => 'https://api.github.com',
        'github_raw' => 'https://raw.githubusercontent.com',
    ];
}

/** The token, or '' while the placeholder is still in place. */
function token(array $c): string
{
    $t = trim((string) $c['github_token']);
    return preg_match('/^[A-Za-z0-9_]{20,}$/', $t) ? $t : '';
}

function send_json(array $data, int $status = 200): never
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-cache');
    echo json_encode($data, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    exit;
}

/** One HTTPS request. Returns [status, body]; status 0 = not reachable. */
function http(string $url, array $headers = [], ?string $post = null, int $timeout = 15): array
{
    $headers[] = 'User-Agent: siege-explorer-web';
    if (function_exists('curl_init')) {
        $h = curl_init($url);
        curl_setopt_array($h, [CURLOPT_RETURNTRANSFER => true, CURLOPT_HTTPHEADER => $headers, CURLOPT_TIMEOUT => $timeout, CURLOPT_CONNECTTIMEOUT => 8]);
        if ($post !== null) curl_setopt_array($h, [CURLOPT_POST => true, CURLOPT_POSTFIELDS => $post]);
        $body = curl_exec($h);
        if ($body === false) error_log('siege-explorer: ' . curl_error($h));
        return [$body === false ? 0 : (int) curl_getinfo($h, CURLINFO_HTTP_CODE), (string) $body];
    }
    $ctx = stream_context_create(['http' => ['method' => $post === null ? 'GET' : 'POST', 'header' => implode("\r\n", $headers), 'content' => $post ?? '', 'timeout' => $timeout, 'ignore_errors' => true]]);
    $body = @file_get_contents($url, false, $ctx);
    $status = preg_match('#^HTTP/\S+ (\d+)#', $http_response_header[0] ?? '', $m) ? (int) $m[1] : 0;
    return [$body === false ? 0 : $status, (string) $body];
}

/** Several small GETs at once: [key => url] gives [key => body] for those that worked. */
function http_many(array $urls): array
{
    $out = [];
    if (!function_exists('curl_multi_init')) {
        foreach ($urls as $k => $u) { [$s, $b] = http($u); if ($s === 200) $out[$k] = $b; }
        return $out;
    }
    foreach (array_chunk($urls, 20, true) as $chunk) {
        $multi = curl_multi_init();
        $handles = [];
        foreach ($chunk as $k => $u) {
            $h = curl_init($u);
            curl_setopt_array($h, [CURLOPT_RETURNTRANSFER => true, CURLOPT_HTTPHEADER => ['User-Agent: siege-explorer-web'], CURLOPT_TIMEOUT => 10, CURLOPT_CONNECTTIMEOUT => 5]);
            curl_multi_add_handle($multi, $h);
            $handles[$k] = $h;
        }
        do { $st = curl_multi_exec($multi, $active); if ($active) curl_multi_select($multi, 1.0); } while ($active && $st === CURLM_OK);
        foreach ($handles as $k => $h) {
            if (curl_getinfo($h, CURLINFO_HTTP_CODE) === 200) $out[$k] = (string) curl_multi_getcontent($h);
            curl_multi_remove_handle($multi, $h);
        }
        curl_multi_close($multi);
    }
    return $out;
}

/** Data files start with a PHP exit line, so opening them in a browser shows nothing. */
const GUARD = "<?php exit; ?>\n";

/** Reads, changes and writes a data file under a lock. $fn gets the old array and returns the new one. */
function update_data(string $name, callable $fn): bool
{
    if (!is_dir(DATA_DIR)) @mkdir(DATA_DIR, 0700, true);
    $f = @fopen(DATA_DIR . "/$name.php", 'c+');
    if (!$f) return false;
    flock($f, LOCK_EX);
    $old = json_decode(substr((string) stream_get_contents($f), strlen(GUARD)), true);
    $new = $fn(is_array($old) ? $old : []);
    ftruncate($f, 0);
    rewind($f);
    $ok = fwrite($f, GUARD . json_encode($new)) !== false;
    fflush($f);
    flock($f, LOCK_UN);
    fclose($f);
    return $ok;
}

/** Forgets report counters older than an hour (the privacy notice promises this). */
function drop_old_hits(array $hits): array
{
    $hits = array_map(fn($times) => array_values(array_filter((array) $times, fn($t) => time() - $t < 3600)), $hits);
    return array_filter($hits);
}
