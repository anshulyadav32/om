const fs = require('fs').promises;
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const ordersFilePath = path.join(__dirname, '../data/orders.json');

const createOrder = async (req, res) => {
  try {
    const data = await fs.readFile(ordersFilePath, 'utf8');
    const orders = JSON.parse(data);
    const newOrder = {
      id: uuidv4(),
      ...req.body,
      createdAt: new Date().toISOString()
    };
    orders.push(newOrder);
    await fs.writeFile(ordersFilePath, JSON.stringify(orders, null, 2));
    res.status(201).json({
      message: 'Order created successfully',
      orderId: newOrder.id,
      order: newOrder
    });
  } catch (error) {
    res.status(500).json({ message: 'Error creating order', error: error.message });
  }
};

module.exports = {
  createOrder
};
