# Requerimientos del Sistema de Gestion Comercial

## 1. Introduccion

### 1.1 Proposito
Este documento define los requerimientos funcionales y no funcionales del **Sistema de Gestion Comercial**, una aplicacion web orientada a pequenas y medianas empresas que necesitan administrar clientes, productos, proveedores, ventas e inventario desde un solo lugar.

### 1.2 Alcance
El sistema permitira:
- Registrar y consultar clientes y proveedores.
- Administrar el catalogo de productos.
- Registrar ventas y generar comprobantes.
- Controlar el inventario con alertas de stock minimo.
- Generar reportes basicos de ventas.

### 1.3 Definiciones
| Termino | Significado |
|---------|-------------|
| CRUD | Crear, Leer, Actualizar, Borrar (Create, Read, Update, Delete) |
| SKU | Stock Keeping Unit, codigo unico de producto |
| Usuario | Persona autorizada a usar el sistema |
| Cliente | Persona o empresa que compra productos |
| Proveedor | Persona o empresa que provee productos al negocio |

## 2. Requerimientos Funcionales

### RF-01 - Gestion de Usuarios
- RF-01.1: El sistema debe permitir el registro de usuarios con nombre, correo y contrasena.
- RF-01.2: El sistema debe autenticar a los usuarios mediante correo y contrasena.
- RF-01.3: El sistema debe distinguir entre rol **Administrador** y rol **Vendedor**.

### RF-02 - Gestion de Clientes
- RF-02.1: Registrar clientes con: cedula/NIT, nombre, apellido, telefono, correo, direccion.
- RF-02.2: Consultar el listado de clientes con busqueda por nombre o documento.
- RF-02.3: Modificar los datos de un cliente existente.
- RF-02.4: Eliminar (logico) un cliente.

### RF-03 - Gestion de Productos
- RF-03.1: Registrar productos con: codigo SKU, nombre, descripcion, categoria, precio de compra, precio de venta, stock actual, stock minimo.
- RF-03.2: Listar productos con busqueda por nombre, codigo o categoria.
- RF-03.3: Modificar y eliminar productos.
- RF-03.4: Mostrar alerta visual cuando el stock este por debajo del minimo.

### RF-04 - Gestion de Proveedores
- RF-04.1: Registrar proveedores con: NIT, razon social, telefono, correo, direccion, contacto.
- RF-04.2: Listar y filtrar proveedores.
- RF-04.3: Modificar y eliminar proveedores.

### RF-05 - Gestion de Ventas
- RF-05.1: Registrar una venta seleccionando cliente y agregando productos con sus cantidades.
- RF-05.2: Calcular automaticamente subtotal, impuestos (IVA 19%) y total.
- RF-05.3: Descontar automaticamente del inventario los productos vendidos.
- RF-05.4: Generar un comprobante de venta imprimible.
- RF-05.5: Consultar el historial de ventas por fecha o por cliente.

### RF-06 - Gestion de Inventario
- RF-06.1: Registrar entradas de inventario (compras a proveedores).
- RF-06.2: Registrar salidas de inventario (ventas o ajustes).
- RF-06.3: Mostrar el kardex (movimientos) de cada producto.

### RF-07 - Reportes
- RF-07.1: Reporte de ventas por rango de fechas.
- RF-07.2: Reporte de productos mas vendidos.
- RF-07.3: Reporte de productos con stock bajo.

## 3. Requerimientos No Funcionales

### RNF-01 - Usabilidad
- La interfaz debe ser intuitiva, en espanol, accesible desde cualquier navegador moderno (Chrome, Firefox, Edge).
- El sistema debe ser responsivo (adaptarse a pantallas de escritorio, tablet y movil).

### RNF-02 - Rendimiento
- Las paginas principales deben cargar en menos de 3 segundos en una conexion estandar.
- Las consultas a base de datos deben responder en menos de 1 segundo para listados de hasta 1.000 registros.

### RNF-03 - Seguridad
- Las contrasenas deben almacenarse cifradas (hash).
- El acceso al sistema debe requerir autenticacion.
- Solo los administradores pueden eliminar registros.
- Las comunicaciones en produccion deben usar HTTPS.

### RNF-04 - Disponibilidad
- El sistema debe estar disponible al menos el 95% del tiempo en horario laboral.

### RNF-05 - Mantenibilidad
- El codigo debe seguir convenciones consistentes (nombres en espanol, indentacion, comentarios donde sea necesario).
- El proyecto debe estar versionado en Git.

### RNF-06 - Compatibilidad
- Navegadores soportados: Chrome 100+, Firefox 100+, Edge 100+.
- Resolucion minima: 360px de ancho.

## 4. Restricciones

- Desarrollo inicial solo del frontend (HTML, CSS, JavaScript) en esta primera fase.
- El proyecto debe estar publicado en un repositorio de GitHub.
- Se documentara el proceso en archivos Markdown dentro de la carpeta `documentos/`.

## 5. Actores del Sistema

| Actor | Descripcion |
|-------|-------------|
| **Administrador** | Tiene acceso total al sistema. Gestiona usuarios y configuracion. |
| **Vendedor** | Registra ventas y consulta clientes/productos. No puede eliminar registros maestros. |
| **Cliente final** | No interactua directamente con el sistema, es solo un registro. |

## 6. Casos de Uso Principales

1. **CU-01**: Iniciar sesion en el sistema.
2. **CU-02**: Registrar un nuevo cliente.
3. **CU-03**: Registrar un nuevo producto.
4. **CU-04**: Registrar una venta.
5. **CU-05**: Consultar inventario.
6. **CU-06**: Generar reporte de ventas.
