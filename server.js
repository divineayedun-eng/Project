
const express = require("express");

const app = express();

// Middleware
app.use(express.json());

// In-memory storage
let products = [];

let nextId = 1;

// Test route
app.get("/", (req, res) => {
    res.send("Product CRUD API is running!");
});

// CREATE PRODUCT
app.post("/api/products", (req, res) => {
    const { name, price, description } = req.body;

    const newProduct = {
        id: nextId++,
        name,
        price,
        description
    };

    products.push(newProduct);

    res.status(201).json({
        message: "Product created successfully",
        product: newProduct
    });
});

// GET ALL PRODUCTS
app.get("/api/products", (req, res) => {
    res.status(200).json(products);
});

// GET PRODUCT BY ID
app.get("/api/products/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const product = products.find(p => p.id === id);

    if (!product) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    res.status(200).json(product);
});

// UPDATE PRODUCT
app.put("/api/products/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const product = products.find(p => p.id === id);

    if (!product) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    const { name, price, description } = req.body;

    if (name !== undefined) product.name = name;
    if (price !== undefined) product.price = price;
    if (description !== undefined) product.description = description;

    res.status(200).json({
        message: "Product updated successfully",
        product
    });
});

// DELETE PRODUCT
app.delete("/api/products/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const productIndex = products.findIndex(p => p.id === id);

    if (productIndex === -1) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    const deletedProduct = products.splice(productIndex, 1);

    res.status(200).json({
        message: "Product deleted successfully",
        product: deletedProduct[0]
    });
});

// START SERVER
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

