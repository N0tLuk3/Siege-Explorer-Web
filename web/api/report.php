<?php
// Bug reports and feature requests from the site's form, posted as GitHub issues by the bot
// account, so visitors need no GitHub account. GET tells the page whether this is set up.
require __DIR__ . '/common.php';

$c = config();
$enabled = token($c) !== '';
if ($_SERVER['REQUEST_METHOD'] === 'GET') send_json(['enabled' => $enabled]);
if ($_SERVER['REQUEST_METHOD'] !== 'POST') send_json(['error' => 'method'], 405);
if (!$enabled) send_json(['error' => 'reports are off'], 404);

$raw = (string) file_get_contents('php://input', false, null, 0, 20001);
if (strlen($raw) > 20000) send_json(['error' => 'too large'], 413);
$f = json_decode($raw, true);
if (!is_array($f)) send_json(['error' => 'bad request'], 400);
// hidden field filled in, or sent in under 3 seconds: a bot. Pretend it worked.
if (!empty($f['website']) || (int) ($f['elapsed'] ?? 0) < 3000) send_json(['ok' => true]);

/** User text for the issue: no @mentions, no HTML comments, capped. */
function clean($s, int $max): string
{
    $s = is_string($s) ? $s : '';
    $s = str_replace(["\r", '@', '<!--'], ['', "@\u{200b}", '&lt;!--'], $s);
    return preg_match('/^.{0,' . $max . '}/us', trim($s), $m) ? $m[0] : '';
}
$bug = ($f['kind'] ?? '') !== 'feature';
$title = str_replace("\n", ' ', clean($f['title'] ?? '', 120));
$desc = clean($f['desc'] ?? '', 5000);
// at least 3 characters each (characters, not bytes); the form checks the same
if (!preg_match('/^.{3}/us', $title) || !preg_match('/^.{3}/us', $desc)) send_json(['error' => 'missing'], 400);

// counter per connection: only a keyed hash of the IP is stored, for an hour
$free = false;
$stored = update_data('limits', function (array $hits) use (&$free, $c): array {
    $hits = drop_old_hits($hits);
    $key = hash_hmac('sha256', (string) ($_SERVER['REMOTE_ADDR'] ?? ''), token($c));
    $free = count($hits[$key] ?? []) < (int) $c['reports_per_hour'];
    if ($free) $hits[$key][] = time();
    return $hits;
});
if (!$stored) { error_log('siege-explorer: api/data is not writable'); send_json(['error' => 'server'], 500); }
if (!$free) send_json(['error' => 'rate'], 429);

// extra labels the visitor picked: only those the form offers (config report_labels)
$labels = [$bug ? 'bug' : 'enhancement'];
foreach ((array) ($f['tags'] ?? []) as $tag) {
    if (is_string($tag) && in_array($tag, $c['report_labels'], true) && !in_array($tag, $labels, true)) $labels[] = $tag;
}

$parts = ['### ' . ($bug ? 'Description' : 'Request') . "\n\n$desc"];
$steps = clean($f['steps'] ?? '', 3000);
if ($bug && $steps !== '') $parts[] = "### Steps to reproduce\n\n$steps";
$sys = str_replace('`', "'", clean($f['sys'] ?? '', 1500));
if ($bug && $sys !== '') $parts[] = "### System\n\n```\n$sys\n```";
$parts[] = '_Sent anonymously through the report form on the website._';

[$status, $body] = http("{$c['github_api']}/repos/{$c['issues_repo']}/issues", [
    'Authorization: Bearer ' . token($c), 'Accept: application/vnd.github+json', 'X-GitHub-Api-Version: 2022-11-28', 'Content-Type: application/json',
], json_encode(['title' => ($bug ? '[Bug] ' : '[Feature] ') . $title, 'body' => implode("\n\n", $parts), 'labels' => $labels]));
$issue = json_decode($body, true);
if ($status !== 201 || !isset($issue['html_url'])) {
    error_log("siege-explorer: GitHub answered $status: " . substr($body, 0, 300));
    // the number says what is wrong: 401 token invalid, 403/404 no access, 410 issues switched off, 0 not reachable
    send_json(['error' => 'github', 'status' => $status], 502);
}
send_json(['ok' => true, 'url' => $issue['html_url'], 'number' => $issue['number']]);
