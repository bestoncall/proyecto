# Modelado de Datos

## 1. Modelo Entidad-Relacion (ER)

A continuacion se presenta el modelo conceptual del sistema en notacion textual. Cada entidad incluye sus atributos y se senala la clave primaria con `PK` y las claves foraneas con `FK`.

```
+-------------------+        +-------------------+        +-------------------+
|     USUARIO       |        |     CLIENTE       |        |    PROVEEDOR      |
+-------------------+        +-------------------+        +-------------------+
| PK id_usuario     |        | PK id_cliente     |        | PK id_proveedor   |
|    nombre         |        |    tipo_doc       |        |    nit            |
|    correo         |        |    documento      |        |    razon_social   |
|    contrasena_hash|        |    nombre         |        |    contacto       |
|    rol            |        |    apellido       |        |    telefono       |
|    fecha_creacion |        |    telefono       |        |    correo         |
|    activo         |        |    correo         |        |    direccion      |
+-------------------+        |    direccion      |        |    ciudad         |
        |                    |    ciudad         |        |    activo         |
        | (registra)         |    activo         |        +-------------------+
        |                    +-------------------+                 |
        |                            |                             | (provee)
        |                            | (realiza)                   |
        v                            v                             v
+-------------------+        +-------------------+        +-------------------+
|     VENTA         |        |  DETALLE_VENTA    |        |    PRODUCTO       |
+-------------------+        +-------------------+        +-------------------+
| PK id_venta       |<-------| PK id_detalle     |------->| PK id_producto    |
| FK id_cliente     | 1   N  | FK id_venta       |  N   1 |    sku            |
| FK id_usuario     |        | FK id_producto    |        |    nombre         |
|    fecha          |        |    cantidad       |        |    descripcion    |
|    subtotal       |        |    precio_unit    |        |    categoria      |
|    iva            |        |    subtotal       |        |    precio_compra  |
|    total          |        +-------------------+        |    precio_venta   |
|    estado         |                                     |    stock_actual   |
+-------------------+                                     |    stock_minimo   |
                                                          | FK id_proveedor   |
                                                          |    activo         |
                                                          +-------------------+
                                                                  |
                                                                  | (genera)
                                                                  v
                                                          +-------------------+
                                                          | MOVIMIENTO_INV    |
                                                          +-------------------+
                                                          | PK id_movimiento  |
                                                          | FK id_producto    |
                                                          |    tipo (E/S)     |
                                                          |    cantidad       |
                                                          |    fecha          |
                                                          |    motivo         |
                                                          | FK id_usuario     |
                                                          +-------------------+
```

## 2. Diccionario de Datos

### Tabla: USUARIO
| Campo | Tipo | Tamano | Restriccion | Descripcion |
|-------|------|--------|-------------|-------------|
| id_usuario | INT | - | PK, AUTO_INCREMENT | Identificador unico |
| nombre | VARCHAR | 100 | NOT NULL | Nombre completo |
| correo | VARCHAR | 150 | UNIQUE, NOT NULL | Correo electronico (login) |
| contrasena_hash | VARCHAR | 255 | NOT NULL | Hash de la contrasena (bcrypt) |
| rol | ENUM | - | NOT NULL | 'admin' o 'vendedor' |
| fecha_creacion | DATETIME | - | DEFAULT NOW | Fecha de alta |
| activo | BOOLEAN | - | DEFAULT TRUE | Borrado logico |

### Tabla: CLIENTE
| Campo | Tipo | Tamano | Restriccion | Descripcion |
|-------|------|--------|-------------|-------------|
| id_cliente | INT | - | PK, AUTO_INCREMENT | Identificador unico |
| tipo_doc | ENUM | - | NOT NULL | 'CC', 'NIT', 'CE', 'TI' |
| documento | VARCHAR | 20 | UNIQUE, NOT NULL | Numero de documento |
| nombre | VARCHAR | 100 | NOT NULL | Nombre o nombres |
| apellido | VARCHAR | 100 | NULL | Apellido (NULL si es empresa) |
| telefono | VARCHAR | 20 | NULL | Telefono de contacto |
| correo | VARCHAR | 150 | NULL | Correo electronico |
| direccion | VARCHAR | 200 | NULL | Direccion fisica |
| ciudad | VARCHAR | 80 | NULL | Ciudad |
| activo | BOOLEAN | - | DEFAULT TRUE | Borrado logico |

### Tabla: PROVEEDOR
| Campo | Tipo | Tamano | Restriccion | Descripcion |
|-------|------|--------|-------------|-------------|
| id_proveedor | INT | - | PK, AUTO_INCREMENT | Identificador unico |
| nit | VARCHAR | 20 | UNIQUE, NOT NULL | NIT del proveedor |
| razon_social | VARCHAR | 150 | NOT NULL | Nombre legal |
| contacto | VARCHAR | 100 | NULL | Persona de contacto |
| telefono | VARCHAR | 20 | NULL | Telefono |
| correo | VARCHAR | 150 | NULL | Correo |
| direccion | VARCHAR | 200 | NULL | Direccion |
| ciudad | VARCHAR | 80 | NULL | Ciudad |
| activo | BOOLEAN | - | DEFAULT TRUE | Borrado logico |

### Tabla: PRODUCTO
| Campo | Tipo | Tamano | Restriccion | Descripcion |
|-------|------|--------|-------------|-------------|
| id_producto | INT | - | PK, AUTO_INCREMENT | Identificador unico |
| sku | VARCHAR | 30 | UNIQUE, NOT NULL | Codigo interno |
| nombre | VARCHAR | 150 | NOT NULL | Nombre del producto |
| descripcion | TEXT | - | NULL | Descripcion larga |
| categoria | VARCHAR | 80 | NULL | Categoria del producto |
| precio_compra | DECIMAL | 12,2 | NOT NULL | Precio al que se compra |
| precio_venta | DECIMAL | 12,2 | NOT NULL | Precio al publico |
| stock_actual | INT | - | DEFAULT 0 | Cantidad disponible |
| stock_minimo | INT | - | DEFAULT 0 | Umbral de alerta |
| id_proveedor | INT | - | FK proveedor, NULL | Proveedor principal |
| activo | BOOLEAN | - | DEFAULT TRUE | Borrado logico |

### Tabla: VENTA
| Campo | Tipo | Tamano | Restriccion | Descripcion |
|-------|------|--------|-------------|-------------|
| id_venta | INT | - | PK, AUTO_INCREMENT | Identificador unico |
| id_cliente | INT | - | FK cliente, NOT NULL | Cliente comprador |
| id_usuario | INT | - | FK usuario, NOT NULL | Vendedor que registro |
| fecha | DATETIME | - | DEFAULT NOW | Fecha y hora de la venta |
| subtotal | DECIMAL | 12,2 | NOT NULL | Suma sin impuestos |
| iva | DECIMAL | 12,2 | NOT NULL | Impuesto calculado |
| total | DECIMAL | 12,2 | NOT NULL | Total a pagar |
| estado | ENUM | - | DEFAULT 'confirmada' | 'confirmada', 'anulada' |

### Tabla: DETALLE_VENTA
| Campo | Tipo | Tamano | Restriccion | Descripcion |
|-------|------|--------|-------------|-------------|
| id_detalle | INT | - | PK, AUTO_INCREMENT | Identificador unico |
| id_venta | INT | - | FK venta, NOT NULL | Venta a la que pertenece |
| id_producto | INT | - | FK producto, NOT NULL | Producto vendido |
| cantidad | INT | - | NOT NULL, CHECK > 0 | Unidades vendidas |
| precio_unit | DECIMAL | 12,2 | NOT NULL | Precio al momento de la venta |
| subtotal | DECIMAL | 12,2 | NOT NULL | cantidad * precio_unit |

### Tabla: MOVIMIENTO_INV
| Campo | Tipo | Tamano | Restriccion | Descripcion |
|-------|------|--------|-------------|-------------|
| id_movimiento | INT | - | PK, AUTO_INCREMENT | Identificador unico |
| id_producto | INT | - | FK producto, NOT NULL | Producto afectado |
| tipo | ENUM | - | NOT NULL | 'entrada' o 'salida' |
| cantidad | INT | - | NOT NULL, CHECK > 0 | Unidades movidas |
| fecha | DATETIME | - | DEFAULT NOW | Fecha del movimiento |
| motivo | VARCHAR | 200 | NULL | Razon (compra, venta, ajuste) |
| id_usuario | INT | - | FK usuario, NOT NULL | Quien registro |

## 3. Relaciones

| Relacion | Cardinalidad | Descripcion |
|----------|-------------|-------------|
| USUARIO - VENTA | 1 a N | Un usuario puede registrar muchas ventas |
| CLIENTE - VENTA | 1 a N | Un cliente puede realizar muchas ventas |
| VENTA - DETALLE_VENTA | 1 a N | Una venta tiene varios items |
| PRODUCTO - DETALLE_VENTA | 1 a N | Un producto aparece en varios detalles |
| PROVEEDOR - PRODUCTO | 1 a N | Un proveedor surte muchos productos |
| PRODUCTO - MOVIMIENTO_INV | 1 a N | Un producto tiene historial de movimientos |
| USUARIO - MOVIMIENTO_INV | 1 a N | Un usuario registra muchos movimientos |

## 4. Reglas de negocio

1. Cuando se confirma una **venta**, por cada item del detalle se debe:
   - Restar la cantidad vendida al `stock_actual` del producto.
   - Insertar un registro en `MOVIMIENTO_INV` con `tipo = 'salida'`.
2. Cuando se registra una **entrada de inventario** (compra a proveedor):
   - Sumar la cantidad al `stock_actual`.
   - Insertar un registro en `MOVIMIENTO_INV` con `tipo = 'entrada'`.
3. No se permite registrar una venta de un producto si `cantidad > stock_actual`.
4. El IVA se calcula como `subtotal * 0.19`.
5. Los registros se eliminan logicamente (campo `activo = FALSE`), no fisicamente, para preservar historico.

## 5. Script SQL (DDL inicial - MySQL)

```sql
CREATE DATABASE gestion_comercial CHARACTER SET utf8mb4;
USE gestion_comercial;

CREATE TABLE usuario (
    id_usuario       INT AUTO_INCREMENT PRIMARY KEY,
    nombre           VARCHAR(100) NOT NULL,
    correo           VARCHAR(150) NOT NULL UNIQUE,
    contrasena_hash  VARCHAR(255) NOT NULL,
    rol              ENUM('admin','vendedor') NOT NULL,
    fecha_creacion   DATETIME DEFAULT CURRENT_TIMESTAMP,
    activo           BOOLEAN DEFAULT TRUE
);

CREATE TABLE cliente (
    id_cliente  INT AUTO_INCREMENT PRIMARY KEY,
    tipo_doc    ENUM('CC','NIT','CE','TI') NOT NULL,
    documento   VARCHAR(20) NOT NULL UNIQUE,
    nombre      VARCHAR(100) NOT NULL,
    apellido    VARCHAR(100),
    telefono    VARCHAR(20),
    correo      VARCHAR(150),
    direccion   VARCHAR(200),
    ciudad      VARCHAR(80),
    activo      BOOLEAN DEFAULT TRUE
);

CREATE TABLE proveedor (
    id_proveedor INT AUTO_INCREMENT PRIMARY KEY,
    nit          VARCHAR(20) NOT NULL UNIQUE,
    razon_social VARCHAR(150) NOT NULL,
    contacto     VARCHAR(100),
    telefono     VARCHAR(20),
    correo       VARCHAR(150),
    direccion    VARCHAR(200),
    ciudad       VARCHAR(80),
    activo       BOOLEAN DEFAULT TRUE
);

CREATE TABLE producto (
    id_producto   INT AUTO_INCREMENT PRIMARY KEY,
    sku           VARCHAR(30) NOT NULL UNIQUE,
    nombre        VARCHAR(150) NOT NULL,
    descripcion   TEXT,
    categoria     VARCHAR(80),
    precio_compra DECIMAL(12,2) NOT NULL,
    precio_venta  DECIMAL(12,2) NOT NULL,
    stock_actual  INT DEFAULT 0,
    stock_minimo  INT DEFAULT 0,
    id_proveedor  INT,
    activo        BOOLEAN DEFAULT TRUE,
    FOREIGN KEY (id_proveedor) REFERENCES proveedor(id_proveedor)
);

CREATE TABLE venta (
    id_venta   INT AUTO_INCREMENT PRIMARY KEY,
    id_cliente INT NOT NULL,
    id_usuario INT NOT NULL,
    fecha      DATETIME DEFAULT CURRENT_TIMESTAMP,
    subtotal   DECIMAL(12,2) NOT NULL,
    iva        DECIMAL(12,2) NOT NULL,
    total      DECIMAL(12,2) NOT NULL,
    estado     ENUM('confirmada','anulada') DEFAULT 'confirmada',
    FOREIGN KEY (id_cliente) REFERENCES cliente(id_cliente),
    FOREIGN KEY (id_usuario) REFERENCES usuario(id_usuario)
);

CREATE TABLE detalle_venta (
    id_detalle  INT AUTO_INCREMENT PRIMARY KEY,
    id_venta    INT NOT NULL,
    id_producto INT NOT NULL,
    cantidad    INT NOT NULL CHECK (cantidad > 0),
    precio_unit DECIMAL(12,2) NOT NULL,
    subtotal    DECIMAL(12,2) NOT NULL,
    FOREIGN KEY (id_venta) REFERENCES venta(id_venta),
    FOREIGN KEY (id_producto) REFERENCES producto(id_producto)
);

CREATE TABLE movimiento_inv (
    id_movimiento INT AUTO_INCREMENT PRIMARY KEY,
    id_producto   INT NOT NULL,
    tipo          ENUM('entrada','salida') NOT NULL,
    cantidad      INT NOT NULL CHECK (cantidad > 0),
    fecha         DATETIME DEFAULT CURRENT_TIMESTAMP,
    motivo        VARCHAR(200),
    id_usuario    INT NOT NULL,
    FOREIGN KEY (id_producto) REFERENCES producto(id_producto),
    FOREIGN KEY (id_usuario) REFERENCES usuario(id_usuario)
);
```
