<?php
// PHP-FPM 专用入口，配置和会话目录均位于网站根目录之外。
declare(strict_types=1);
const SESSION_SECONDS = 24 * 60 * 60;
header('Cache-Control: no-store');

function finish(int $status): never {
    http_response_code($status);
    exit;
}

$method = $_SERVER['REQUEST_METHOD'];
if ($method === 'GET' && empty($_COOKIE['grid8145'])) finish(401);
if ($method !== 'GET' && ($_SERVER['CONTENT_TYPE'] ?? '') !== 'application/json') finish(415);

$config = json_decode(file_get_contents(__DIR__ . '/credentials.json'), true);
if (empty($config['hash']) || !isset($config['username'])) finish(503);
if ($method === 'POST') {
    $input = json_decode(file_get_contents('php://input'), true);
    if (!is_string($input['username'] ?? null) || !is_string($input['password'] ?? null)) finish(400);
    if (!password_verify($input['password'], $config['hash']) ||
        !hash_equals($config['username'], $input['username'])) finish(401);
}

session_name('grid8145');
session_save_path(__DIR__ . '/sessions');
session_set_cookie_params([
    'path' => '/', 'httponly' => true, 'samesite' => 'Strict',
    'secure' => ($_SERVER['HTTPS'] ?? '') === 'on',
]);
if (!session_start(['use_strict_mode' => 1, 'gc_maxlifetime' => SESSION_SECONDS,
    'use_only_cookies' => 1, 'cache_limiter' => ''])) finish(503);
$version = hash('sha256', $config['hash'] . $config['username']);
switch ($method) {
    case 'GET':
        $remaining = ($_SESSION['expires'] ?? 0) - time();
        $valid = ($_SESSION['version'] ?? '') === $version && $remaining > 0;
        if ($valid) header('X-Session-Remaining: ' . $remaining);
        session_write_close();
        finish($valid ? 204 : 401);
    case 'POST':
        if (!session_regenerate_id(true)) finish(503);
        $_SESSION = ['version' => $version, 'expires' => time() + SESSION_SECONDS];
        header('X-Session-Remaining: ' . SESSION_SECONDS);
        session_write_close();
        finish(204);
    case 'DELETE':
        session_destroy();
        setcookie(session_name(), '', ['expires' => 1, 'path' => '/', 'httponly' => true, 'samesite' => 'Strict']);
        finish(204);
    default:
        finish(405);
}
