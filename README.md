# 📚 Biblioteca API

📋 Procedimientos

1. 🔄 Clonar repositorio
    Clona el repositorio a tu máquina local con el siguiente comando:
```
git clone https://...
```

2. 🗄️ Restaurar la base de datos
    Crea y configura la base de datos con las siguientes sentencias SQL:
```
CREATE DATABASE biblioteca;
USE biblioteca;
CREATE TABLE libros (
    id INT PRIMARY KEY AUTO_INCREMENT,
    titulo VARCHAR(30) NOT NULL,
    numpaginas INT NOT NULL,
    categoria VARCHAR(30) NOT NULL
) ENGINE=InnoDB;
```

3. 💻 Abrir el proyecto en VSCode
Abre la carpeta del proyecto en Visual Studio Code para comenzar a trabajar.

4. 🛠️ Instalar dependencias
Abre la terminal (usa CTRL + Ñ) y ejecuta el siguiente comando para instalar las dependencias:
npm install

5. 🔧 Configurar el archivo .env
Crea y configura el archivo .env en la raíz del proyecto con los parámetros de conexión a la base de datos. Ejemplo:
```
sql
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_DATABASE=biblioteca
DB_PORT=3306
```

7. ▶️ Ejecutar el servidor con nodemon
Inicia el servidor ejecutando:
```
nodemon server
```

8. ✅ Verificar los endpoints
Prueba los endpoints utilizando la herramienta ThunderClient.

🌐 Endpoints

POST /api/libros - 📝 Crear un libroEjemplo de cuerpo: {"titulo": "Libro de prueba", "numpaginas": 200, "categoria": "Ficción"}

GET /api/libros - 🔍 Obtener todos los libros

GET /api/libros/:id - 🔎 Obtener un libro por IDEjemplo: GET /api/libros/1

PUT /api/libros/:id - ✏️ Actualizar un libroEjemplo de cuerpo: {"titulo": "Libro actualizado"}

DELETE /api/libros/:id - 🗑️ Eliminar un libroEjemplo: DELETE /api/libros/1
