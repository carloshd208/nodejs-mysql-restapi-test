import {config} from 'dotenv'

config()

export const PORT=process.env.PORT || 3000
export const DB_HOST=process.env.DB_HOST || 'localhost'
export const DB_PORT=process.env.DB_PORT || 3306
export const DB_USER=process.env.DB_USER || conect
export const DB_PASSWORD=process.env.DB_PASSWORD || 'C0nect@83'
export const DB_DATABASE=process.env.DB_DATABASE || 'compañia'

console.info("El puerto Nodejs: " + process.env.PORT);

console.info("El Host de Mysql es: " + process.env.DB_HOST);
console.info("El puerto de Mysql es: " + process.env.DB_PORT);
console.info("El usuario de Mysql es: " + process.env.DB_USER);
console.info("El paswrod de Mysql es: " + process.env.DB_PASSWORD);
console.info("El nombre de la base es " + process.env.DB_DATABASE);