# Investigacion: Postman

## Que es Postman

Postman es una **plataforma para el desarrollo, prueba y documentacion de APIs** (Application Programming Interfaces). Permite enviar solicitudes HTTP (GET, POST, PUT, DELETE, etc.) a un servidor y analizar las respuestas, sin necesidad de escribir codigo cliente.

Originalmente nacio como una extension del navegador Chrome y hoy es una aplicacion de escritorio multiplataforma (Windows, Linux, Mac) y tambien funciona en web.

## Para que sirve

- **Probar APIs REST y SOAP** durante el desarrollo, sin tener que construir un cliente HTML/JS solo para verificar que el backend responde bien.
- **Automatizar pruebas** mediante scripts en JavaScript dentro de cada peticion.
- **Documentar APIs** de forma automatica a partir de las peticiones guardadas.
- **Colaborar en equipo**: las colecciones de peticiones se pueden compartir con otros desarrolladores.
- **Simular servidores (mock servers)** para que el frontend pueda trabajar antes de que el backend este listo.
- **Monitorear APIs** en produccion ejecutando colecciones de forma programada.

## Conceptos basicos

| Concepto | Descripcion |
|----------|-------------|
| **Request** | Una peticion HTTP individual (metodo, URL, headers, body). |
| **Collection** | Conjunto de requests agrupadas (por ejemplo, todas las del modulo de clientes). |
| **Environment** | Conjunto de variables (por ejemplo, `{{base_url}}`) que cambian entre desarrollo, pruebas y produccion. |
| **Workspace** | Espacio de trabajo compartido con el equipo. |
| **Tests** | Scripts en JavaScript que se ejecutan despues de cada respuesta para validarla. |
| **Pre-request Script** | Scripts que se ejecutan antes de enviar la peticion. |
| **Mock Server** | Servidor falso que devuelve respuestas predefinidas. |

## Como se usa

### 1. Instalacion

Descargar desde [postman.com/downloads](https://www.postman.com/downloads/) e instalar. Tambien se puede usar la version web en [web.postman.co](https://web.postman.co/).

### 2. Crear una peticion

1. Crear una nueva **Collection** (por ejemplo: "Sistema Gestion Comercial").
2. Dentro, crear una nueva **Request**.
3. Seleccionar el metodo HTTP (GET, POST, PUT, DELETE...).
4. Escribir la URL (por ejemplo: `http://localhost:8080/api/clientes`).
5. En la pestana **Headers** agregar cabeceras como `Content-Type: application/json`.
6. En la pestana **Body** (para POST/PUT) elegir `raw` + `JSON` y escribir el cuerpo:

```json
{
  "nombre": "Juan Perez",
  "email": "juan@ejemplo.com",
  "telefono": "3001234567"
}
```

7. Presionar **Send** y revisar la respuesta abajo.

### 3. Variables de entorno

En lugar de escribir `http://localhost:8080` en cada peticion, se crea un environment con:

| Variable | Valor desarrollo | Valor produccion |
|----------|------------------|------------------|
| `base_url` | `http://localhost:8080` | `https://api.miempresa.com` |
| `token` | `abc123...` | `xyz789...` |

Y se usan asi en la URL: `{{base_url}}/api/clientes`.

### 4. Tests automaticos

En la pestana **Tests** se pueden escribir validaciones en JavaScript:

```javascript
pm.test("El status es 200", function () {
    pm.response.to.have.status(200);
});

pm.test("La respuesta es un JSON valido", function () {
    pm.response.to.be.json;
});

pm.test("El cliente tiene id", function () {
    var jsonData = pm.response.json();
    pm.expect(jsonData.id).to.exist;
});
```

### 5. Ejecutar colecciones completas

Con el **Collection Runner** se ejecutan todas las peticiones de una coleccion en orden y se obtiene un reporte de pasos exitosos y fallidos. Util para pruebas de regresion.

### 6. Compartir y colaborar

- Exportar coleccion: boton **...** > **Export** > genera un archivo `.json` que se puede subir al repositorio del proyecto.
- Importar coleccion: boton **Import** y seleccionar el archivo.
- Compartir en linea: las colecciones se sincronizan con la cuenta de Postman.

## Casos de uso tipicos en un proyecto web

1. **Verificar formularios HTML**: probar que los datos enviados desde el formulario llegan bien al backend.
2. **Probar autenticacion**: hacer login y guardar el token para usarlo en peticiones posteriores.
3. **Probar CRUD completo**: crear, leer, actualizar y borrar registros (clientes, productos, ventas).
4. **Validar codigos de error**: confirmar que el servidor devuelve 404 cuando no existe el recurso, 400 con datos invalidos, etc.

## Ventajas y desventajas

**Ventajas:**
- Interfaz grafica intuitiva, no requiere escribir codigo para probar.
- Soporta automatizacion compleja.
- Excelente para trabajo en equipo.
- Genera documentacion automatica.

**Desventajas:**
- Requiere cuenta para sincronizar y compartir.
- Versiones recientes consumen bastante memoria.
- Algunas funciones avanzadas son de pago.

## Referencias

- Sitio oficial: https://www.postman.com/
- Documentacion: https://learning.postman.com/docs/
- Aprendizaje: https://learning.postman.com/
