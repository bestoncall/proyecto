# Sistema de Gestion Comercial

Aplicacion web para administrar clientes, productos, proveedores, ventas e inventario de pequenas y medianas empresas.

## Tecnologias

- **HTML5** - Estructura de las paginas
- **CSS3** - Estilos y diseno responsivo
- **JavaScript** (vanilla) - Interactividad en el formulario de ventas
- **Git / GitHub** - Control de versiones

## Estructura del proyecto

```
proycto local/
|-- index.html                    # Home / Dashboard
|-- login.html                    # Pantalla de inicio de sesion
|-- nosotros.html                 # Pagina estatica - Acerca de
|-- contacto.html                 # Pagina estatica - Contacto
|-- README.md                     # Este archivo
|-- .gitignore                    # Archivos ignorados por git
|
|-- css/
|   |-- styles.css                # Hoja de estilos global
|
|-- js/
|   |-- ventas.js                 # Logica del formulario de ventas
|
|-- img/                          # Imagenes y recursos visuales
|
|-- pages/                        # Modulos del sistema (formularios)
|   |-- clientes.html             # Registrar cliente
|   |-- productos.html            # Registrar producto
|   |-- proveedores.html          # Registrar proveedor
|   |-- ventas.html               # Registrar venta
|   |-- inventario.html           # Movimientos de inventario
|
|-- documentos/                   # Documentacion del proyecto
    |-- requerimientos.md         # Requerimientos funcionales y no funcionales
    |-- mockups_wireframes.md     # Mockups y wireframes
    |-- Modelado_de_datos.md      # Modelo entidad-relacion y DDL
    |-- investigacion_docker.md   # Investigacion sobre Docker
    |-- investigacion_postman.md  # Investigacion sobre Postman
```

## Como ejecutar el proyecto

No requiere instalacion. Basta con abrir el archivo `index.html` en cualquier navegador moderno (Chrome, Firefox, Edge).

Para una mejor experiencia (rutas absolutas, peticiones AJAX), se puede usar un servidor local:

```bash
# Con Python 3
python -m http.server 8000

# Con Node.js
npx http-server -p 8000
```

Luego abrir en el navegador: `http://localhost:8000`

## Roles del equipo

| Rol | Responsabilidad |
|-----|-----------------|
| **Lider del proyecto** | Crear el repositorio, coordinar, definir prioridades |
| **Frontend** | Desarrollar pantallas HTML/CSS/JS |
| **Backend** | Implementar API y logica de negocio (siguiente fase) |
| **DBA / Disenador** | Mantener modelo de datos y mockups |

## Como contribuir (para el resto del equipo)

1. Clonar el repositorio:
   ```bash
   git clone https://github.com/USUARIO/NOMBRE-REPO.git
   cd NOMBRE-REPO
   ```

2. Crear una rama para su trabajo:
   ```bash
   git checkout -b feature/nombre-de-su-feature
   ```

3. Hacer cambios, agregar y confirmar:
   ```bash
   git add .
   git commit -m "Descripcion del cambio"
   ```

4. Subir la rama:
   ```bash
   git push origin feature/nombre-de-su-feature
   ```

5. Crear un Pull Request en GitHub.

## Como subir el proyecto a GitHub (lider)

El repositorio local ya esta inicializado. Para publicarlo en GitHub:

1. Crear un nuevo repositorio en https://github.com/new (sin README, sin .gitignore - ya los tenemos).
2. En la terminal, desde la carpeta del proyecto:
   ```bash
   git remote add origin https://github.com/SU_USUARIO/NOMBRE_REPO.git
   git branch -M main
   git push -u origin main
   ```

3. Para agregar colaboradores:
   - GitHub > el repositorio > **Settings** > **Collaborators** > **Add people**.

## Documentacion

Toda la documentacion del proyecto se encuentra en la carpeta [`documentos/`](documentos/):

- [Requerimientos](documentos/requerimientos.md)
- [Mockups y Wireframes](documentos/mockups_wireframes.md)
- [Modelado de Datos](documentos/Modelado_de_datos.md)
- [Investigacion Docker](documentos/investigacion_docker.md)
- [Investigacion Postman](documentos/investigacion_postman.md)

## Estado actual

- [x] Estructura del repositorio
- [x] Documentacion (requerimientos, mockups, modelo de datos)
- [x] Investigacion Docker y Postman
- [x] HTML formularios de entrada de datos
- [x] Home page y paginas estaticas
- [x] Hoja de estilos CSS
- [x] JavaScript de la venta (calculo de totales)
- [ ] Backend / API REST
- [ ] Conexion a base de datos
- [ ] Autenticacion real
- [ ] Reportes
