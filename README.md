Proyecto Final Backend Edgar Salamanca.
API REST desarrollada con Node.js y Express para la gestión de productos utilizando Firebase Firestore y autenticación mediante JWT.

Repositorio
https://github.com/emiguelsr/Proyecto_Final_BackEnd_Edgar_Salamanca

Deploy
https://proyecto-final-backend-edgar-salamanca.onrender.com

Tecnologías utilizadas
Node.js
Express
Firebase Firestore
JWT
Dotenv
Cors
Body Parser

Credenciales de prueba
Email: admin@gmail.com
Password: 1234

Endpoints
Productos
GET https://proyecto-final-backend-edgar-salamanca.onrender.com/api/products
GET https://proyecto-final-backend-edgar-salamanca.onrender.com/api/products/:id
POST https://proyecto-final-backend-edgar-salamanca.onrender.com/api/products/create
DELETE https://proyecto-final-backend-edgar-salamanca.onrender.com/api/products/:id
Autenticación
POST https://proyecto-final-backend-edgar-salamanca.onrender.com/api/auth/login

Funcionalidades
Obtener productos.
Obtener producto por ID.
Crear productos.
Eliminar productos.
Persistencia con Firestore.
Login mediante JWT.
Protección de rutas mediante middleware de autenticación.