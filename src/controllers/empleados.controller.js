import {pool} from '../db.js';


// **************************************************   GET EMPLEADOS ***********************************************************************************
//export const getempleados=(req,res)=> res.send('Obteniendo empleados')

export const getempleados= async (req,res)=> 
{
    try
    {
        //throw new Error('Error inesperado'); //Forzamos un error
         const [rows]= await pool.query('select * from empleado');
         res.json(rows);
    }
    catch (error)
    {
        return res.status(500).json('Error Inesperado en la Base de Datos');
    }
   
}

// **************************************************   GET SOLO UN EMPLEADO ***********************************************************************************
/*export const getempleado=(req,res)=> res.send('Obteniendo un Empleado')*/

/*export const getempleado=(req,res)=>
{
    console.info(req.params.id)
    res.send("Obteniendo empleado: " + req.params.id)
} */

export const getempleado= async (req,res)=> 
{
    try
    {
            const [rows]= await pool.query('select * from empleado where id=?',[req.params.id]);

            if (rows.length<=0)
            {
                return res.status(404).json({messaje:'empleado no encontrado'})
            }
            else
            {
                res.json(rows[0]);
            }
    }
    catch (error)
    {
        return res.status(500).json('Error Inesperado en la Base de Datos');
    }
            
}

// **************************************************   POST EMPLEADOS *********************************************************************************

//export const postempleados=(req,res)=> res.send('Creando empleados')

export const postempleados= async (req,res)=> 
{
    console.info(req.body); //obtenemos los valores recibidos por POST en formato JSON
    const {name,salary}=req.body; // obtenemos individualmente los valores recibidos por post en formato JSON
   
    try
    {
             const [rows]=await pool.query('insert into empleado (name,salary) values (?,?)',[name,salary]); // lo valores obtennidos lo smandamos al Pool
            //res.send('Post exitoso'); // mandamos un mensaje
            res.send({rows}); //mandamos a consola el resultdo obtenido de la consulta en formato JSON
            
            res.send( // mandamos solo id, name,salary en formato json
                {
                    id: rows.insertId,
                    name,
                    salary,
                }
            );
    }
    catch (error)
    {
        return res.status(500).json('Error Inesperado en la Base de Datos');
    }
   
   
}

//**************************************************     */ PUT o PATCH EMPLEADOS ********************************************************************************
//export const putempleados=(req,res)=> res.send('Actualizando empleados')

export const putempleados= async (req,res)=> 
{
    const {id}=req.params
    const {name,salary}=req.body

    try
    {
        const [resultado]= await pool.query('update empleado set name= IFNULL (?,name), salary=IFNULL (?,salary) where id=?',[name,salary,id]);
        console.log(id,name,salary)

        if (resultado.affectedRows<=0)
        {
            return res.status(404).json({message:'Empleado no encontrado'})
        }
        else
        {
            const [rows]= await pool.query('select * from empleado where id=?',[id]);

            res.json(rows[0]);// solo el primer elemento
        }
    }
    catch (error)
    {
        return res.status(500).json('Error Inesperado en la Base de Datos');
    }

   
}


//**************************************************     */ BORRAR EMPLEADOS *******************************************************************************
//export const deleteempleados=(req,res)=> res.send('Eliminando empleados')

export const deleteempleados= async (req,res)=> 
{

    try
    {
         const [resultado]= await pool.query('delete from empleado where id=?',[req.params.id]);
        console.info(resultado);
    

        if (resultado.affectedRows<=0)
        {
            return res.status(404).json({message:'Empleado no encontrado'})
        }
        else
        {
            //res.json(rows[0]);
            // res.send('Empleado eliminado');
            res.sendStatus(204);
        }
    }
    catch (error)
    {
        return res.status(500).json('Error Inesperado en la Base de Datos');
    }

  
 
}