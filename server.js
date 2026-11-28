const express = require("express");
const app = express();
app.get("/", (pedido, respuesta)=>{
    respuesta.send("¡Bienvenidos al muro");
});
app.get("/recados", (pedido, respuesta)=>{
    respuesta.send(["Ana: Hola", "Luis: ¿Hay tarea?"]);
});
app.listen(3000);