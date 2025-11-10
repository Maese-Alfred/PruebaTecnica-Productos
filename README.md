# Prueba Técnica - Gestión de Productos y Categorías

Este proyecto consiste en una **aplicación full stack** desarrollada con **Node.js (Express)** para el backend y **React (Vite)** para el frontend.  
Su propósito es gestionar **productos y categorías** a través de una interfaz sencilla que consume una API REST.


##  Tecnologías utilizadas

### Backend
- Node.js  
- Express.js  
- Sequelize (ORM)  
- MySQL   
- dotenv (para variables de entorno)  
- CORS  

###  Frontend
- React con Vite  
- TypeScript o JavaScript  
- Fetch API para llamadas al backend  


## Configuración del entorno


###  Clonar el repositorio
bash
git clone https://github.com/Maese-Alfred/PruebaTecnica-Productos.git
cd PruebaTecnica-Productos

### Configurar archivos .env
-En la carpeta api-prueba-tenica es necesario crear un archivo .env con esta informacion: 
DATABASE_URL=mysql://avnadmin:AVNS_NptDnjfbiAyclSbBwuP@mysql-3585cad0-productos.l.aivencloud.com:18142/defaultdb?ssl-mode=REQUIRED
PORT=3000
FRONTEND_URL=http://localhost:5173
-Usando esta ruta
api-prueba-tenica/
 ├── models/
 ├── controllers/
 ├── routes/
 ├── config/
 ├── server.js
 ├── package.json
 └── .env

 -Para la carpeta front-pruebaTecnica se debe crear el .env con la siguiente linea:
 VITE_API_URL=http://localhost:3000
 -Usando esta ruta
 front-pruebaTecnica/
 ├── src/
 ├── public/
 ├── package.json
 └── .env

 ### Iniciar proyectos
 -Para iniciar tanto el backend como el frontend es necesario utilizar la consola de comandos, es posible hacerlo desde la nativa de windows o desde visual studio code

 Despues de clonar el repositorio y ubicarnos en la carpeta contenedora de api-prueba-tenica y front-pruebaTecnica debemos abrir 2 consolas, en la primera hacemos:
 cd api-prueba-tenica
 npm install 
 npm start
 con estos comandos nos movemos a la carpeta del backend, instalamos dependencias y ejecutamos

 En la segunda consola hacemos:
 cd front-pruebaTecnica
 npm install 
 npm run dev
 con estos comandos nos movemos a la carpeta del frontend, instalamos dependencias y ejecutamos

##  Autor
Luis Alfredo Pinzón Quintero
Repositorio: Maese-Alfred

Proyecto: PruebaTecnica-Productos
