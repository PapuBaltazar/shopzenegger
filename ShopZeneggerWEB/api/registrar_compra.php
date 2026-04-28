<?php
// api/registrar_compra.php
// ── Recibe una compra y:
//    1. Inserta cada producto en la tabla `clientes`
//    2. Descuenta la cantidad del inventario correspondiente
// ─────────────────────────────────────────────────────────────

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');          // permite llamadas desde el HTML local
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

// Preflight CORS
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Método no permitido']);
    exit;
}

require_once 'db.php';

// ── Leer body JSON ────────────────────────────────────────────
$body = json_decode(file_get_contents('php://input'), true);

if (!$body || empty($body['nombre']) || empty($body['items'])) {
    http_response_code(400);
    echo json_encode(['error' => 'Datos incompletos. Se requiere nombre e items.']);
    exit;
}

$nombre = trim($body['nombre']);
$items  = $body['items'];   // array de productos del carrito

$conn = conectar();

// Usar transacción para que todo se guarde junto o nada
$conn->begin_transaction();

try {

    foreach ($items as $item) {

        $producto  = trim($item['producto']);
        $categoria = trim($item['categoria']);   // 'Consumible', 'Ropa', 'Accesorio'
        $cantidad  = (int) $item['cantidad'];
        $precio    = (float) $item['precio'];
        $talla     = isset($item['talla']) ? trim($item['talla']) : null;

        // Validaciones básicas
        if (!in_array($categoria, ['Consumible', 'Ropa', 'Accesorio'])) {
            throw new Exception("Categoría inválida: $categoria");
        }
        if ($cantidad <= 0 || $precio <= 0) {
            throw new Exception("Cantidad o precio inválido para: $producto");
        }

        // ── 1. Registrar en tabla clientes ──────────────────
        $stmt = $conn->prepare(
            "INSERT INTO clientes (nombre, producto, categoria, cantidad, precio_unitario)
             VALUES (?, ?, ?, ?, ?)"
        );
        $stmt->bind_param('sssid', $nombre, $producto, $categoria, $cantidad, $precio);
        $stmt->execute();
        $stmt->close();

        // ── 2. Descontar del inventario correspondiente ─────
        if ($categoria === 'Consumible') {

            $stmt = $conn->prepare(
                "UPDATE inventario_consumibles
                 SET cantidad = cantidad - ?
                 WHERE producto = ? AND cantidad >= ?"
            );
            $stmt->bind_param('isi', $cantidad, $producto, $cantidad);
            $stmt->execute();
            if ($stmt->affected_rows === 0) {
                throw new Exception("Sin stock suficiente para: $producto");
            }
            $stmt->close();

        } elseif ($categoria === 'Accesorio') {

            $stmt = $conn->prepare(
                "UPDATE inventario_accesorios
                 SET cantidad = cantidad - ?
                 WHERE producto = ? AND cantidad >= ?"
            );
            $stmt->bind_param('isi', $cantidad, $producto, $cantidad);
            $stmt->execute();
            if ($stmt->affected_rows === 0) {
                throw new Exception("Sin stock suficiente para: $producto");
            }
            $stmt->close();

        } elseif ($categoria === 'Ropa') {

            if (empty($talla)) {
                throw new Exception("Se requiere talla para el producto de ropa: $producto");
            }

            $stmt = $conn->prepare(
                "UPDATE inventario_ropa
                 SET cantidad = cantidad - ?
                 WHERE producto = ? AND talla = ? AND cantidad >= ?"
            );
            $stmt->bind_param('issi', $cantidad, $producto, $talla, $cantidad);
            $stmt->execute();
            if ($stmt->affected_rows === 0) {
                throw new Exception("Sin stock suficiente para: $producto talla $talla");
            }
            $stmt->close();

        }
    }

    // Todo bien — confirmar transacción
    $conn->commit();
    $conn->close();

    echo json_encode([
        'ok'      => true,
        'mensaje' => 'Compra registrada correctamente',
        'cliente' => $nombre,
        'items'   => count($items)
    ]);

} catch (Exception $e) {

    // Algo falló — revertir todo
    $conn->rollback();
    $conn->close();

    http_response_code(400);
    echo json_encode(['error' => $e->getMessage()]);
}
?>