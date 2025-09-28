const express = require("express");
const app = express();
const productsRouter = require("./src/routers/products");
const cors = require("cors");
require("dotenv").config();

const PORT = process.env.PORT || 4002;

app.use(cors());
app.use(express.json());

app.use("/products", productsRouter);

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});