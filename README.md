# 🛒 E-commerce Backend (Series & Películas)

![Node.js](https://img.shields.io/badge/Node.js-v24.14-339933?style=flat&logo=node.js&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-v4-000000?style=flat&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?style=flat&logo=mongodb&logoColor=white)
![Swagger](https://img.shields.io/badge/Swagger-Documentation-85EA2D?style=flat&logo=swagger&logoColor=white)

Este proyecto es una API REST y Backend completo para una plataforma de e-commerce enfocada en la venta de series y películas. Desarrollado con una arquitectura robusta, escalable y basada en capas, el sistema maneja desde la autenticación segura hasta la persistencia y la comunicación en tiempo real.

> 🚀 **Lanzamiento original:** Febrero 2024 • **Refactorización y mantenimiento:** 2026

---

## 🛠️ Stack Tecnológico

*   **Runtime:** Node.js (v24+)
*   **Framework:** Express.js
*   **Base de Datos:** MongoDB & Mongoose (ODM)
*   **Autenticación:** Passport.js (Local & Google OAuth2) + JSON Web Tokens (JWT)
*   **Motor de Plantillas:** Handlebars (Vistas del Admin y Chat)
*   **Tiempo Real:** Socket.io (Gestión de Chat y Productos en vivo)
*   **Servicios:** Nodemailer (Mailing para recuperación de claves)
*   **Logs y Testing:** Winston Logger & Faker.js (Mocking de datos)

---

## 📦 Funcionalidades Principales

### 🔐 Autenticación & Autorización
*   **Multi-estrategia:** Registro e inicio de sesión tradicional por Email/Password o mediante **Google OAuth2**.
*   **Roles del Sistema:** Sistema de permisos segmentado por roles (`USER`, `PREMIUM`, `ADMIN`). Los administradores pueden gestionar y cambiar los roles de los usuarios en su panel.
*   **Seguridad:** Recuperación segura de contraseñas mediante el envío de tokens por correo electrónico.

### 🎬 Gestión de Catálogo & Carrito
*   **CRUD Completo:** Creación, edición y eliminación de productos de series y películas con soporte para imágenes dinámicas.
*   **Carrito de Compras:** Persistencia en MongoDB para carritos vinculados a usuarios con manejo estricto de unidades y stock.
*   **Checkout & Ticket:** Procesamiento de compra automatizado que descuenta stock y genera una orden/ticket final con los detalles de facturación.

---

## 📖 Documentación Interactiva (API REST)

La API se encuentra 100% documentada bajo el estándar de **OpenAPI 3.0** utilizando archivos independientes de configuración YAML.

Para explorar y probar los endpoints interactivos, levantá el servidor localmente y accedé a:
👉 **[http://localhost:8080/api/docs](http://localhost:8080/api/docs)**

![Documentación con Swagger](./public/img/swagger-ui.png)

---

## ⚙️ Variables de Entorno

Crea un archivo llamado `.env` en la raíz del proyecto y configura tus credenciales locales:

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
---

## Instalación y Uso

1. **Requisitos previos:** Asegurate de tener Node.js instalado en tu sistema.

2. **Clonar el repositorio e instalar dependencias:**
   ```bash
   npm install
   ```

3. **⚠️ Nota Crítica antes de arrancar (Estructura de Multer):**
   Dado que Git no trackea carpetas vacías y el sistema usa `multer` para la subida de archivos, debes crear manualmente la siguiente estructura dentro de `src/` antes del primer inicio para evitar errores de tipo `ENOENT`:
   ```text
   src/
    └── img/
         ├── profile/
         ├── product/
         └── document/
   ```

4. **Iniciar el servidor en entorno de desarrollo:**
   ```bash
   npm start
   ```

*   **Aplicación General:** [http://localhost:8080/](http://localhost:8080/)
*   **Panel de Administración:** [http://localhost:8080/admin/user](http://localhost:8080/admin/user)