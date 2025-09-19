console.log("*****************  INICIO NODEJS   ******************");

import express from 'express';
import empleadosRoutes from './routes/empleados.routes.js'
import pingRoutes from './routes/ping_routes.js'
import {PORT} from './config.js'


const app=express();

app.use(express.json()); //Forzamos el contenido recibido a json

/************************************RUTAS HTTP*************************************/

// PROBAR CONECCION AL SERVIDOR MYSQL
app.use('/api',empleadosRoutes)
// RUTAS GET,POST,PUT,DELETE
app.use(pingRoutes)
// EN CASO DE QUE SE ACCEDA AUNA RUTA QUE NO EXISTE
app.use((req,res,next)=>
{
    res.status(404).json({message: 'ruta no encontrada'})
});

export default app;