<?php
// api/registro.php
// ── Registra un usuario nuevo en la tabla `usuarios`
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

$body = json_decode(file_get_contents('php://input'), true);

// ── Validar campos requeridos ─────────────────────────────────
$nombre   = trim($body['nombre']   ?? '');
$apellido = trim($body['apellido'] ?? '');
$email    = trim($body['email']    ?? '');
$password = trim($body['password'] ?? '');

if (!$nombre || !$apellido || !$email || !$password) {
    http_response_code(400);
    echo json_encode(['error' => 'Todos los campos son obligatorios']);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['error' => 'El correo electrónico no es válido']);
    exit;
}

if (strlen($password) < 8) {
    http_response_code(400);
    echo json_encode(['error' => 'La contraseña debe tener mínimo 8 caracteres']);
    exit;
}

$conn = conectar();

// ── Verificar que el email no esté registrado ─────────────────
$stmt = $conn->prepare("SELECT id_usuario FROM usuarios WHERE email = ?");
$stmt->bind_param('s', $email);
$stmt->execute();
$stmt->store_result();

if ($stmt->num_rows > 0) {
    $stmt->close();
    $conn->close();
    http_response_code(409);
    echo json_encode(['error' => 'Este correo ya está registrado']);
    exit;
}
$stmt->close();

// ── Guardar con contraseña hasheada ──────────────────────────
// password_hash usa bcrypt por defecto — nunca se guarda el texto plano
$hash = password_hash($password, PASSWORD_DEFAULT);

$stmt = $conn->prepare(
    "INSERT INTO usuarios (nombre, apellido, email, password) VALUES (?, ?, ?, ?)"
);
$stmt->bind_param('ssss', $nombre, $apellido, $email, $hash);

if ($stmt->execute()) {
    $stmt->close();
    $conn->close();
    echo json_encode([
        'ok'      => true,
        'mensaje' => 'Cuenta creada correctamente',
        'nombre'  => $nombre
    ]);
} else {
    $stmt->close();
    $conn->close();
    http_response_code(500);
    echo json_encode(['error' => 'Error al guardar el usuario']);
}
?>