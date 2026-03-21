# E-commerce Backend

Este proyecto es un backend para un e-commerce que ofrece una variedad de funcionalidades, incluyendo autenticación de usuarios, gestión de productos, carrito de compras y finalización de compras. Está desarrollado en Node.js y utiliza Express.js como framework web.
1er lanzamiento febrero 2024

## Funcionalidades

### Autenticación de usuarios:

- Los usuarios pueden registrarse e iniciar sesión con su email y contraseña.
- También se ofrece la opción de iniciar sesión con Google OAuth2.
- Recuperación de contraseña mediante envío de correo electrónico con un enlace para restablecerla.

### Gestión de productos:

- Los administradores y usuarios pueden agregar nuevos productos con imágenes.
- Se pueden modificar y eliminar productos existentes.
- Los administradores pueden modificar el rol de los usuarios a PREMIUM.

### Carrito de compras:

- Los usuarios pueden agregar productos al carrito y gestionar las unidades a comprar.

### Finalización de compras:

- Los usuarios pueden finalizar la compra, generando una orden que incluye los productos seleccionados y la información de envío.

## Requisitos previos

- Node.js instalado en tu sistema.

## Instalación

npm install

## ⚙️ Variables de Entorno

Para ejecutar este proyecto de forma local, es necesario configurar las variables de entorno. 
Crea un archivo llamado `.env` en la raíz del proyecto y agrega las siguientes variables reemplazando los valores con tus propias credenciales:

```env
MONGO_URI=tu_string_de_conexion_a_mongo_aqui
GOOGLE_CLIENT_ID=tu_client_id_de_google_aqui
GOOGLE_CLIENT_SECRET=tu_client_secret_aqui
PASSPORT_CLIENTID=mismo_client_id_de_google
PASSPORT_CLIENTSECRET=mismo_client_secret
SESSION_SECRET=inventa_un_texto_secreto_cualquiera
GMAIL_USER=tu_email@gmail.com
GMAIL_PASSWORD=tu_app_password_de_google_de_16_letras
NODE_ENV=development
```

# Uso

1. Inicia el servidor:
   npm start

2. Accede a la aplicación en tu navegador:
   e-commerce http://localhost:8080/
   Administrador http://localhost:8080/admin/user

## ⚠️ Nota importante sobre la subida de archivos (Multer)

Git, por defecto, no incluye carpetas vacías en el repositorio. Dado que este proyecto utiliza `multer` para la gestión y carga de imágenes dinámicas, es **estrictamente necesario** crear las carpetas de destino de forma manual antes de probar la subida de archivos. 

De lo contrario, el servidor arrojará un error `ENOENT: no such file or directory`.

Asegúrate de crear la siguiente estructura de carpetas dentro de `src/`:

```text
src/
 └── img/
      ├── profile/
      ├── product/
      └── document/
```
      
### Tecnologías utilizadas

- Node.js
- Express.js
- MongoDB
- Mongoose
- Handlebars (para las vistas)
- Passport.js (para la autenticación)
- Multer (para la gestión de archivos)
- Socket.io (para la comunicación en tiempo real)
- Nodemailer (para el envío de correos electrónicos)
- JWT (para la generación de tokens de autenticación)
