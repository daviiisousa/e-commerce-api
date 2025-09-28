const productsDetailsMocks = require("../mocks/productDetails");
const productsMocks = require("../mocks/products");

async function getAllProducts(req, res) {
  try {
    const products = productsMocks;
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: "Erro ao buscar produtos" });
  }
}

async function getProductById(req, res) {
  try {
    const product = productsDetailsMocks.find(
      (product) => product.id === parseInt(req.params.id)
    );

    if (!product) {
      return res.status(404).json({ message: "Produto não encontrado" });
    }

    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({ message: "Erro ao buscar produto" });
  }
}

module.exports = {
  getAllProducts,
  getProductById,
};
