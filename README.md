Biblioteca API

Procedimientos


Clonar repositorio

git clone https://...


Restaurar la base de datos

CREATE DATABASE biblioteca;
USE biblioteca;
CREATE TABLE libros (
    id INT PRIMARY KEY AUTO_INCREMENT,
    titulo VARCHAR(30) NOT NULL,
    numpaginas INT NOT NULL,
    categoria VARCHAR(30) NOT NULL
) ENGINE=InnoDB;

Abrir el proyecto en VSCode


Abrir la terminal (CTRL + Ñ) y escribir:

npm install


Crear y configurar el archivo .env con los parámetros de conexión a la base de datos


Ejecutar el servidor con nodemon:

nodemon server



Verificar los endpoints (GET/POST/PUT/DELETE) utilizando Postman o ThunderClient

Endpoints





POST /api/libros - Crear un libro



GET /api/libros - Obtener todos los libros



GET /api/libros/:id - Obtener un libro por ID



PUT /api/libros/:id - Actualizar un libro



DELETE /api/libros/:id - Eliminar un libro