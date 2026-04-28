<?php
// api/login.php
// ── Verifica credenciales contra la tabla `usuarios`
// ─────────────────────────────────────────────────────────────

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { http_response_code(200); exit; }

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Método no permitido']);
    exit;
}

require_once 'db.php';

$body     = json_decode(file_get_contents('php://input'), true);
$email    = trim($body['email']    ?? '');
$password = trim($body['password'] ?? '');

if (!$email || !$password) {
    http_response_code(400);
    echo json_encode(['error' => 'Email y contraseña son obligatorios']);
    exit;
}

$conn = conectar();

// ── Buscar usuario por email ──────────────────────────────────
$stmt = $conn->prepare(
    "SELECT id_usuario, nombre, apellido, password FROM usuarios WHERE email = ?"
);
$stmt->bind_param('s', $email);
$stmt->execute();
$stmt->bind_result($id, $nombre, $apellido, $hash);
$encontrado = $stmt->fetch();
$stmt->close();
$conn->close();

if (!$encontrado) {
    http_response_code(401);
    echo json_encode(['error' => 'El correo no está registrado']);
    exit;
}

// ── Verificar contraseña con el hash guardado ─────────────────
if (!password_verify($password, $hash)) {
    http_response_code(401);
    echo json_encode(['error' => 'Contraseña incorrecta']);
    exit;
}

// ── Login exitoso ─────────────────────────────────────────────
echo json_encode([
    'ok'       => true,
    'mensaje'  => 'Inicio de sesión exitoso',
    'id'       => $id,
    'nombre'   => $nombre,
    'apellido' => $apellido,
    'email'    => $email
]);
?>