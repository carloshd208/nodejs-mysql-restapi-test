import {Router} from 'express';
import {getempleados,postempleados,putempleados,deleteempleados,getempleado} from '../controllers/empleados.controller.js'

const router=Router()

    //GET para Todos los usuarios

    router.get('/empleados',getempleados)

    //GET para solo un usuario

    router.get('/empleados/:id',getempleado)

    //POST

    router.post('/empleados',postempleados)

    //PUT

    //router.put('/empleados/:id',putempleados) // actualiza todos los campos

    //PATCH

    router.patch('/empleados/:id',putempleados) // actualiza solo algunos campos


    //DELETE

    router.delete('/empleados/:id',deleteempleados)


export default router