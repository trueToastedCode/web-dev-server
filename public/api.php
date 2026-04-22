<?php
// Beispiel-PHP-Datei zum Testen der PHP-Integration
$data = [
    'message' => 'Hallo von PHP! 🐘',
    'php_version' => phpversion(),
    'timestamp' => date('d.m.Y H:i:s'),
    'status' => 'success'
];

header('Content-Type: application/json');
echo json_encode($data, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE);
