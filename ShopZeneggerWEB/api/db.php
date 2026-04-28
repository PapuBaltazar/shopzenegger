<?php
// api/db.php
// ── Conexión a MySQL ─────────────────────────────────────────
// Ajusta los valores si tu XAMPP usa puerto o usuario diferente.

define('DB_HOST', 'localhost');
define('DB_USER', 'root');       // usuario por defecto en XAMPP
define('DB_PASS', '');           // contraseña vacía por defecto en XAMPP
define('DB_NAME', 'shopzenegger');

function conectar() {
    $conn = new mysqli(DB_HOST, DB_USER, DB_PASS, DB_NAME);

    if ($conn->connect_error) {
        http_response_code(500);
        echo json_encode(['error' => 'Error de conexión: ' . $conn->connect_error]);
        exit;
    }

    $conn->set_charset('utf8mb4');
    return $conn;
}
?>