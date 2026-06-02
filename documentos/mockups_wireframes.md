# Mockups y Wireframes

Este documento describe la disposicion visual de las pantallas principales del **Sistema de Gestion Comercial**. Los wireframes estan representados en formato ASCII para facilitar la lectura sin depender de herramientas externas.

## 1. Estructura general (layout base)

Todas las paginas internas comparten un encabezado, una barra de navegacion lateral y un area de contenido.

```
+----------------------------------------------------------+
| LOGO  Sistema de Gestion Comercial      Usuario v | Salir|
+--------+-------------------------------------------------+
|        |                                                 |
| Inicio |                                                 |
| Clientes|              AREA DE CONTENIDO                 |
| Produc. |                                                 |
| Provee. |                                                 |
| Ventas  |                                                 |
| Invent. |                                                 |
| Reports |                                                 |
|        |                                                 |
+--------+-------------------------------------------------+
| (c) 2026 Sistema de Gestion Comercial                    |
+----------------------------------------------------------+
```

## 2. Pantalla: Home / Dashboard

```
+----------------------------------------------------------+
| HEADER                                                   |
+--------+-------------------------------------------------+
| MENU   |  Bienvenido, Juan                               |
|        |                                                 |
|        |  +-------------+ +-------------+ +-----------+  |
|        |  | Ventas hoy  | | Clientes    | | Stock bajo|  |
|        |  |   $ 450.000 | |     35      | |     7     |  |
|        |  +-------------+ +-------------+ +-----------+  |
|        |                                                 |
|        |  Ultimas ventas                                 |
|        |  +-------------------------------------------+  |
|        |  | Fecha    | Cliente    | Total            |  |
|        |  |----------|------------|------------------|  |
|        |  | 02/06/26 | Ana Lopez  | $ 120.000        |  |
|        |  | 02/06/26 | Luis Diaz  | $  85.000        |  |
|        |  +-------------------------------------------+  |
+--------+-------------------------------------------------+
```

## 3. Pantalla: Login

```
+----------------------------------------------------------+
|                                                          |
|              +--------------------------+                |
|              |    INICIAR SESION        |                |
|              |--------------------------|                |
|              |                          |                |
|              |  Correo:                 |                |
|              |  [______________________]|                |
|              |                          |                |
|              |  Contrasena:             |                |
|              |  [______________________]|                |
|              |                          |                |
|              |  [   Ingresar   ]        |                |
|              |                          |                |
|              |  Olvido su contrasena?   |                |
|              +--------------------------+                |
|                                                          |
+----------------------------------------------------------+
```

## 4. Pantalla: Formulario de Cliente (entrada de datos)

```
+----------------------------------------------------------+
| HEADER                                                   |
+--------+-------------------------------------------------+
| MENU   |  Registrar Cliente                              |
|        |  ---------------------------------------------- |
|        |                                                 |
|        |  Tipo de documento: [ CC v ]                    |
|        |  Documento:         [____________________]      |
|        |  Nombre:            [____________________]      |
|        |  Apellido:          [____________________]      |
|        |  Telefono:          [____________________]      |
|        |  Correo:            [____________________]      |
|        |  Direccion:         [____________________]      |
|        |  Ciudad:            [ Bogota v ]                |
|        |                                                 |
|        |  [ Guardar ]    [ Cancelar ]                    |
+--------+-------------------------------------------------+
```

## 5. Pantalla: Formulario de Producto

```
+----------------------------------------------------------+
| HEADER                                                   |
+--------+-------------------------------------------------+
| MENU   |  Registrar Producto                             |
|        |  ---------------------------------------------- |
|        |                                                 |
|        |  Codigo SKU:        [____________________]      |
|        |  Nombre:            [____________________]      |
|        |  Descripcion:       [____________________]      |
|        |                     [____________________]      |
|        |  Categoria:         [ Bebidas v ]               |
|        |  Precio compra:     [____________________]      |
|        |  Precio venta:      [____________________]      |
|        |  Stock inicial:     [____________________]      |
|        |  Stock minimo:      [____________________]      |
|        |  Proveedor:         [ Proveedor 1 v ]           |
|        |                                                 |
|        |  [ Guardar ]    [ Cancelar ]                    |
+--------+-------------------------------------------------+
```

## 6. Pantalla: Formulario de Venta

```
+----------------------------------------------------------+
| HEADER                                                   |
+--------+-------------------------------------------------+
| MENU   |  Nueva Venta                                    |
|        |  ---------------------------------------------- |
|        |                                                 |
|        |  Cliente: [ Buscar... v ]   Fecha: 02/06/2026   |
|        |                                                 |
|        |  Agregar producto:                              |
|        |  Producto: [ Coca Cola 600ml v ]                |
|        |  Cantidad: [___]    [ + Agregar ]               |
|        |                                                 |
|        |  +-------------------------------------------+  |
|        |  | Producto       | Cant | Precio | Subtotal|  |
|        |  |----------------|------|--------|---------|  |
|        |  | Coca Cola      |   2  | 3.500  |  7.000  |  |
|        |  | Pan Bimbo      |   1  | 5.500  |  5.500  |  |
|        |  +-------------------------------------------+  |
|        |                                                 |
|        |  Subtotal:      $ 12.500                        |
|        |  IVA (19%):     $  2.375                        |
|        |  TOTAL:         $ 14.875                        |
|        |                                                 |
|        |  [ Confirmar venta ]    [ Cancelar ]            |
+--------+-------------------------------------------------+
```

## 7. Pantalla: Formulario de Proveedor

```
+----------------------------------------------------------+
| HEADER                                                   |
+--------+-------------------------------------------------+
| MENU   |  Registrar Proveedor                            |
|        |  ---------------------------------------------- |
|        |                                                 |
|        |  NIT:               [____________________]      |
|        |  Razon social:      [____________________]      |
|        |  Contacto:          [____________________]      |
|        |  Telefono:          [____________________]      |
|        |  Correo:            [____________________]      |
|        |  Direccion:         [____________________]      |
|        |  Ciudad:            [ Medellin v ]              |
|        |                                                 |
|        |  [ Guardar ]    [ Cancelar ]                    |
+--------+-------------------------------------------------+
```

## 8. Pantalla: Listado generico (ejemplo Clientes)

```
+----------------------------------------------------------+
| HEADER                                                   |
+--------+-------------------------------------------------+
| MENU   |  Clientes                       [ + Nuevo ]     |
|        |                                                 |
|        |  Buscar: [___________________] [ Buscar ]       |
|        |                                                 |
|        |  +-------------------------------------------+  |
|        |  | Doc.    | Nombre        | Telefono       |  |
|        |  |---------|---------------|----------------|  |
|        |  | 12345678| Ana Lopez     | 3001234567     |  |
|        |  | 87654321| Luis Diaz     | 3002345678     |  |
|        |  +-------------------------------------------+  |
|        |                                                 |
|        |  [ << ]  Pag 1 de 5  [ >> ]                     |
+--------+-------------------------------------------------+
```

## 9. Paleta de colores propuesta

| Uso | Color | HEX |
|------|-------|-----|
| Primario | Azul corporativo | `#1e40af` |
| Secundario | Azul claro | `#3b82f6` |
| Exito | Verde | `#16a34a` |
| Alerta | Naranja | `#ea580c` |
| Error | Rojo | `#dc2626` |
| Fondo | Gris claro | `#f3f4f6` |
| Texto | Gris oscuro | `#1f2937` |

## 10. Tipografia

- **Titulos**: Segoe UI / sans-serif, peso 600
- **Cuerpo**: Segoe UI / sans-serif, peso 400
- **Tamano base**: 16px

## Notas finales

- Estos wireframes representan la **primera version**. Pueden refinarse con herramientas como Figma, Balsamiq o Excalidraw mas adelante.
- El sistema debe ser **responsive**: en pantallas pequenas el menu lateral se colapsa en un boton hamburguesa.
