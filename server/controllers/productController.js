const fs = require('fs').promises;
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const productsFilePath = path.join(__dirname, '../data/products.json');

const getAllProducts = async (req, res) => {
  try {
    const data = await fs.readFile(productsFilePath, 'utf8');
    const products = JSON.parse(data);
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: 'Error reading products data', error: error.message });
  }
};

const getProductById = async (req, res) => {
  try {
    const data = await fs.readFile(productsFilePath, 'utf8');
    const products = JSON.parse(data);
    const product = products.find(p => p.id === req.params.id);
    if (product) {
      res.status(200).json(product);
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving product', error: error.message });
  }
};

const addProduct = async (req, res) => {
  try {
    const data = await fs.readFile(productsFilePath, 'utf8');
    const products = JSON.parse(data);
    const newProduct = {
      id: uuidv4(),
      ...req.body
    };
    products.push(newProduct);
    await fs.writeFile(productsFilePath, JSON.stringify(products, null, 2));
    res.status(201).json(newProduct);
  } catch (error) {
    res.status(500).json({ message: 'Error adding product', error: error.message });
  }
};

const updateProduct = async (req, res) => {
  try {
    const data = await fs.readFile(productsFilePath, 'utf8');
    let products = JSON.parse(data);
    const index = products.findIndex(p => p.id === req.params.id);
    if (index !== -1) {
      products[index] = { ...products[index], ...req.body };
      await fs.writeFile(productsFilePath, JSON.stringify(products, null, 2));
      res.status(200).json(products[index]);
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Error updating product', error: error.message });
  }
};

const deleteProduct = async (req, res) => {
  try {
    const data = await fs.readFile(productsFilePath, 'utf8');
    let products = JSON.parse(data);
    const filteredProducts = products.filter(p => p.id !== req.params.id);
    if (products.length !== filteredProducts.length) {
      await fs.writeFile(productsFilePath, JSON.stringify(filteredProducts, null, 2));
      res.status(200).json({ message: 'Product deleted successfully' });
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Error deleting product', error: error.message });
  }
};

module.exports = {
  getAllProducts,
  getProductById,
  addProduct,
  updateProduct,
  deleteProduct
};
