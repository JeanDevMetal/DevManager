const express = require("express");
const tarefasRoutes = require("./routes/tarefas.routes");
const errorHandler = require("./middlewares/error.middleware");
const notFound = require("./middlewares/notFound.middleware");

const app = express();
const PORT = 3001;

// Rotas
app.use(express.json()); 

app.get("/", (req, res) => {
    res.json({
        mensagem: "API do DevManager funcionando!"
    });
});

app.use("/api/tarefas", tarefasRoutes);
app.use(notFound);
app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});