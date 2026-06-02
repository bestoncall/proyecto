# Investigacion: Docker

## Que es Docker

Docker es una plataforma de codigo abierto que permite **empaquetar aplicaciones y todas sus dependencias dentro de unidades portables llamadas contenedores**. Un contenedor incluye el codigo de la aplicacion, las librerias, las variables de entorno y la configuracion necesaria para que la aplicacion se ejecute de forma identica en cualquier maquina (Windows, Linux o Mac).

A diferencia de una maquina virtual tradicional, los contenedores **comparten el kernel del sistema operativo anfitrion**, lo que los hace mucho mas livianos, rapidos de iniciar y eficientes en uso de recursos.

## Para que sirve

- **Garantizar consistencia entre entornos**: el clasico problema de "en mi maquina funciona" desaparece, porque el contenedor se ejecuta igual en desarrollo, pruebas y produccion.
- **Aislar aplicaciones**: cada contenedor corre en su propio entorno aislado, evitando conflictos entre versiones de librerias.
- **Acelerar el desarrollo**: cualquier integrante del equipo puede levantar el entorno completo (base de datos, servidor web, etc.) con un solo comando.
- **Facilitar el despliegue**: el mismo contenedor probado en desarrollo es el que se despliega en produccion.
- **Escalar facilmente**: se pueden lanzar muchas instancias del mismo contenedor para soportar mas carga.
- **Aprovechar microservicios**: cada microservicio puede vivir en su propio contenedor.

## Conceptos basicos

| Concepto | Descripcion |
|----------|-------------|
| **Imagen (Image)** | Plantilla de solo lectura con el sistema y la aplicacion. Es como el "molde". |
| **Contenedor (Container)** | Instancia en ejecucion de una imagen. Es el "objeto" creado a partir del molde. |
| **Dockerfile** | Archivo de texto con las instrucciones para construir una imagen. |
| **Docker Hub** | Registro publico de imagenes (similar a GitHub pero para imagenes Docker). |
| **Volumen (Volume)** | Mecanismo para persistir datos fuera del contenedor. |
| **Docker Compose** | Herramienta para definir y ejecutar varios contenedores juntos mediante un archivo YAML. |

## Como se usa

### 1. Instalacion

En Windows se instala **Docker Desktop** desde [docker.com](https://www.docker.com/products/docker-desktop). Para Linux se usa el gestor de paquetes correspondiente.

Verificar instalacion:
```bash
docker --version
docker run hello-world
```

### 2. Comandos basicos

```bash
# Descargar una imagen
docker pull nginx

# Listar imagenes locales
docker images

# Ejecutar un contenedor
docker run -d -p 8080:80 --name mi-web nginx

# Listar contenedores en ejecucion
docker ps

# Listar todos los contenedores
docker ps -a

# Detener un contenedor
docker stop mi-web

# Eliminar un contenedor
docker rm mi-web

# Eliminar una imagen
docker rmi nginx

# Ver logs de un contenedor
docker logs mi-web

# Entrar a un contenedor en ejecucion
docker exec -it mi-web bash
```

### 3. Crear una imagen con Dockerfile

Ejemplo de Dockerfile para una aplicacion web estatica:

```dockerfile
FROM nginx:alpine
COPY . /usr/share/nginx/html
EXPOSE 80
```

Construir y ejecutar:
```bash
docker build -t mi-proyecto .
docker run -d -p 8080:80 mi-proyecto
```

### 4. Docker Compose (varios servicios)

Archivo `docker-compose.yml` para una app web con base de datos:

```yaml
version: '3.8'
services:
  web:
    image: nginx:alpine
    ports:
      - "8080:80"
    volumes:
      - ./:/usr/share/nginx/html
  db:
    image: mysql:8.0
    environment:
      MYSQL_ROOT_PASSWORD: secreta
      MYSQL_DATABASE: gestion_comercial
    ports:
      - "3306:3306"
```

Levantar todo:
```bash
docker-compose up -d
docker-compose down
```

## Ventajas y desventajas

**Ventajas:**
- Portabilidad total entre entornos.
- Inicio rapido (segundos).
- Bajo consumo de recursos comparado con VMs.
- Gran ecosistema de imagenes preconstruidas.

**Desventajas:**
- Curva de aprendizaje inicial.
- En Windows requiere virtualizacion habilitada (WSL2 o Hyper-V).
- No es la mejor opcion para aplicaciones de escritorio con interfaz grafica.

## Referencias

- Documentacion oficial: https://docs.docker.com/
- Docker Hub: https://hub.docker.com/
- Play with Docker (sandbox online): https://labs.play-with-docker.com/
