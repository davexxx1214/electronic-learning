<?php
// Only run via CLI. Read JSON from stdin, never command-line arguments.
declare(strict_types=1);
if (PHP_SAPI !== 'cli') exit(1);
$input = json_decode(stream_get_contents(STDIN), true, 8, JSON_THROW_ON_ERROR);
if (!is_string($input['username'] ?? null) || $input['username'] === '' ||
    !is_string($input['password'] ?? null) || $input['password'] === '') exit(2);
$config = ['username' => $input['username'], 'hash' => password_hash($input['password'], PASSWORD_DEFAULT)];
umask(0077);
$temp = tempnam(__DIR__, 'credentials-');
if (!$temp || file_put_contents($temp, json_encode($config, JSON_THROW_ON_ERROR)) === false ||
    !chgrp($temp, 'www') || !chmod($temp, 0640) || !rename($temp, __DIR__.'/credentials.json')) exit(3);

