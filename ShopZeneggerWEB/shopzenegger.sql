-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Servidor: 127.0.0.1
-- Tiempo de generación: 27-04-2026 a las 23:00:19
-- Versión del servidor: 10.4.32-MariaDB
-- Versión de PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `shopzenegger`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `clientes`
--

CREATE TABLE `clientes` (
  `id_cliente` int(11) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `producto` varchar(100) NOT NULL,
  `categoria` enum('Consumible','Ropa','Accesorio') NOT NULL,
  `cantidad` int(11) NOT NULL DEFAULT 1,
  `precio_unitario` decimal(10,2) NOT NULL,
  `total` decimal(10,2) GENERATED ALWAYS AS (`cantidad` * `precio_unitario`) STORED
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `clientes`
--

INSERT INTO `clientes` (`id_cliente`, `nombre`, `producto`, `categoria`, `cantidad`, `precio_unitario`) VALUES
(1, 'Carlos Mendoza', 'Whey Gold Standard - Optimum Nutrition', 'Consumible', 2, 899.00),
(2, 'Ana Rodriguez', 'Hoodie Heavyweight M - SHOPZENEGGER', 'Ropa', 1, 699.00),
(3, 'Luis Hernandez', 'Guantes Pro Gym - Harbinger', 'Accesorio', 1, 349.00),
(4, 'Maria Gonzalez', 'C4 Pre-Workout - Cellucor', 'Consumible', 3, 649.00),
(5, 'Jorge Sanchez', 'Shorts Training M - SHOPZENEGGER', 'Ropa', 2, 349.00),
(6, 'Sofia Torres', 'Shaker Pro 700ml - BlenderBottle', 'Accesorio', 2, 279.00),
(7, 'Roberto Diaz', 'Creatina Platinum - MuscleTech', 'Consumible', 1, 349.00),
(8, 'Valeria Reyes', 'Playera Dry-Fit L - SHOPZENEGGER', 'Ropa', 3, 299.00);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `inventario_accesorios`
--

CREATE TABLE `inventario_accesorios` (
  `id_producto` varchar(10) NOT NULL,
  `producto` varchar(100) NOT NULL,
  `cantidad` int(11) NOT NULL DEFAULT 0,
  `precio` decimal(10,2) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `inventario_accesorios`
--

INSERT INTO `inventario_accesorios` (`id_producto`, `producto`, `cantidad`, `precio`) VALUES
('A-001', 'Guantes Pro Gym - Harbinger', 40, 349.00),
('A-002', 'Straps de Levantamiento - Harbinger', 55, 199.00),
('A-003', 'Shaker Pro 700ml - BlenderBottle', 70, 279.00),
('A-004', 'Rodillera 7mm - Rehband', 22, 549.00),
('A-005', 'Cinturon Powerlifting - SBD', 15, 1299.00);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `inventario_consumibles`
--

CREATE TABLE `inventario_consumibles` (
  `id_producto` varchar(10) NOT NULL,
  `producto` varchar(100) NOT NULL,
  `cantidad` int(11) NOT NULL DEFAULT 0,
  `precio` decimal(10,2) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `inventario_consumibles`
--

INSERT INTO `inventario_consumibles` (`id_producto`, `producto`, `cantidad`, `precio`) VALUES
('C-001', 'Whey Gold Standard - Optimum Nutrition', 45, 899.00),
('C-002', 'C4 Pre-Workout - Cellucor', 30, 649.00),
('C-003', 'Super Mass Gainer - Dymatize', 20, 1199.00),
('C-004', 'Creatina Platinum - MuscleTech', 60, 349.00),
('C-005', 'Amino X BCAA - BSN', 38, 479.00),
('C-006', 'Opti-Men Vitaminas - Optimum Nutrition', 25, 399.00);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `inventario_ropa`
--

CREATE TABLE `inventario_ropa` (
  `id_producto` varchar(10) NOT NULL,
  `producto` varchar(100) NOT NULL,
  `talla` enum('XS','S','M','L','XL','XXL') NOT NULL,
  `cantidad` int(11) NOT NULL DEFAULT 0,
  `precio` decimal(10,2) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `inventario_ropa`
--

INSERT INTO `inventario_ropa` (`id_producto`, `producto`, `talla`, `cantidad`, `precio`) VALUES
('R-001', 'Playera Dry-Fit - SHOPZENEGGER', 'S', 20, 299.00),
('R-002', 'Playera Dry-Fit - SHOPZENEGGER', 'M', 35, 299.00),
('R-003', 'Playera Dry-Fit - SHOPZENEGGER', 'L', 28, 299.00),
('R-004', 'Playera Dry-Fit - SHOPZENEGGER', 'XL', 15, 299.00),
('R-005', 'Shorts Training - SHOPZENEGGER', 'S', 18, 349.00),
('R-006', 'Shorts Training - SHOPZENEGGER', 'M', 30, 349.00),
('R-007', 'Shorts Training - SHOPZENEGGER', 'L', 22, 349.00),
('R-008', 'Hoodie Heavyweight - SHOPZENEGGER', 'M', 14, 699.00),
('R-009', 'Hoodie Heavyweight - SHOPZENEGGER', 'L', 18, 699.00),
('R-010', 'Hoodie Heavyweight - SHOPZENEGGER', 'XL', 10, 699.00),
('R-011', 'Tank Top Muscle - SHOPZENEGGER', 'S', 25, 199.00),
('R-012', 'Tank Top Muscle - SHOPZENEGGER', 'M', 32, 199.00),
('R-013', 'Tank Top Muscle - SHOPZENEGGER', 'L', 20, 199.00);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `usuarios`
--

CREATE TABLE `usuarios` (
  `id_usuario` int(11) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `apellido` varchar(100) NOT NULL,
  `email` varchar(150) NOT NULL,
  `password` varchar(255) NOT NULL,
  `fecha_registro` datetime NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `clientes`
--
ALTER TABLE `clientes`
  ADD PRIMARY KEY (`id_cliente`);

--
-- Indices de la tabla `inventario_accesorios`
--
ALTER TABLE `inventario_accesorios`
  ADD PRIMARY KEY (`id_producto`);

--
-- Indices de la tabla `inventario_consumibles`
--
ALTER TABLE `inventario_consumibles`
  ADD PRIMARY KEY (`id_producto`);

--
-- Indices de la tabla `inventario_ropa`
--
ALTER TABLE `inventario_ropa`
  ADD PRIMARY KEY (`id_producto`);

--
-- Indices de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  ADD PRIMARY KEY (`id_usuario`),
  ADD UNIQUE KEY `email` (`email`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `clientes`
--
ALTER TABLE `clientes`
  MODIFY `id_cliente` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  MODIFY `id_usuario` int(11) NOT NULL AUTO_INCREMENT;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
