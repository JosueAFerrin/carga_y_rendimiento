const express = require('express');
const app = express();

const PORT = 3000;

app.use(express.json());

//Ruta GET parra simular una respuesta simple
app.get('/api/hello', (req, res) => {
    setTimeout(() => {
        res.json({ message: 'Hello, world!' });
    }, Math.random() * 500);
});

//Ruta POST para recibir datos y responder con lo recibido
app.post('/api/data', (req, res) => {
    const data = req.body;
    setTimeout(() => {
        res.status(201).json({ recieved: data });
    }, Math.random() * 800);
});

//Inicializar el servidor
app.listen(PORT, () => {
    console.log(`Servidor corrriendo en http://localhost:${PORT}`);
});