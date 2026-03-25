const express = require('express');
const path = require('path');
app = express();
port = 3000;

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname+"/public/index.html"));
  app.get("/scripts/index.js",(req,res)=>{
res.sendFile(path.join(__dirname+"/public/scripts/index.js"),console.log("Función desde el path interno"))
})
})




app.listen(port,()=>{
    console.log("Listening on port: "+port)
}
)