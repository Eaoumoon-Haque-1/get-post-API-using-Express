const express = require('express');
const app = express();

app.use(express.json());
const postRoute = require("./blog");
app.use(postRoute);

app.listen(3000,()=>{
    console.log("server running...")
})