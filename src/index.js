import app from './app.js'
import {PORT} from './config.js'

/* ABRIMOS EL SERVIDOR*/

app.listen(PORT);
console.log("*****************  SERVIDOR CORRIENDO EN PUERTO " + PORT + " ******************");