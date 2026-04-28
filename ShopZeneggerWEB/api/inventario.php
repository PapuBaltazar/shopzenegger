<?php
// api/inventario.php
// ── Devuelve el inventario de las 3 categorías en un solo JSON
// ─────────────────────────────────────────────────────────────

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

require_once 'db.php';

$conn = conectar();

$resultado = [
    'consumibles' => [],
    'accesorios'  => [],
    'ropa'        => []
];

// Consumibles
$r = $conn->query("SELECT * FROM inventario_consumibles ORDER BY id_producto");
while ($fila = $r->fetch_assoc()) $resultado['consumibles'][] = $fila;

// Accesorios
$r = $conn->query("SELECT * FROM inventario_accesorios ORDER BY id_producto");
while ($fila = $r->fetch_assoc()) $resultado['accesorios'][] = $fila;

// Ropa
$r = $conn->query("SELECT * FROM inventario_ropa ORDER BY id_producto");
while ($fila = $r->fetch_assoc()) $resultado['ropa'][] = $fila;

$conn->close();

echo json_encode($resultado, JSON_UNESCAPED_UNICODE);
?>