const express = require("express");
const app = express();

app.get("/", (req, res) => {
    res.json({ mensaje: "Microservicio funcionando correctamente" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log("Microservicio activo en el puerto " + PORT);
});
