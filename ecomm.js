// ecomm.js
const express = require('express');
const cors = require('cors'); // Import the cors package
const app = express();
const port = 3000;

// Enable CORS for all routes to allow frontend access
app.use(cors());

// Middleware to parse JSON bodies
app.use(express.json());

// --- Simulated Database ---
// In a real application, this would be a database like MongoDB or PostgreSQL
const products = [
    { id: 1, name: 'Wireless Headphones', price: 99.99, imageUrl: 'https://placehold.co/400x300/a855f7/ffffff?text=Headphones', description: 'Experience crystal-clear audio with these comfortable, noise-cancelling wireless headphones. Perfect for music lovers on the go.' },
    { id: 2, name: 'Smartwatch', price: 199.50, imageUrl: 'https://placehold.co/400x300/4f46e5/ffffff?text=Smartwatch', description: 'Stay connected and track your fitness goals with this feature-rich smartwatch. Includes heart rate monitor and GPS.' },
    { id: 3, name: 'Portable Bluetooth Speaker', price: 75.00, imageUrl: 'https://placehold.co/400x300/ec4899/ffffff?text=Speaker', description: 'Take your music anywhere with this durable, waterproof speaker. Powerful sound in a compact design.' },
    { id: 4, name: 'E-Reader Tablet', price: 120.00, imageUrl: 'https://placehold.co/400x300/0ea5e9/ffffff?text=E-Reader', description: 'Read for hours without eye strain on this tablet with a high-resolution, glare-free display.' },
    { id: 5, name: 'Ergonomic Gaming Mouse', price: 45.75, imageUrl: 'https://placehold.co/400x300/f59e0b/ffffff?text=Gaming+Mouse', description: 'Gain the competitive edge with this highly responsive gaming mouse. Customizable buttons and RGB lighting.' },
    { id: 6, name: 'External SSD 1TB', price: 89.99, imageUrl: 'https://placehold.co/400x300/10b981/ffffff?text=External+SSD', description: 'Transfer large files in seconds with this high-speed, 1TB external solid-state drive. Compact and durable.' },
    { id: 7, name: 'Mechanical Keyboard', price: 149.00, imageUrl: 'https://placehold.co/400x300/6366f1/ffffff?text=Keyboard', description: 'Enjoy a satisfying typing experience with this mechanical keyboard, featuring tactile switches and a full-size layout.' },
    { id: 8, name: 'Webcam with Mic', price: 65.50, imageUrl: 'https://placehold.co/400x300/d946ef/ffffff?text=Webcam', description: 'Look your best on video calls with this 1080p HD webcam. Integrated microphone for clear audio.' },
];

let users = [];
let cart = []; 

// --- API Endpoints ---

// GET /api/products
// Fetch all products
app.get('/api/products', (req, res) => {
    res.json(products);
});

// GET /api/products/:id
// Fetch a single product by ID
app.get('/api/products/:id', (req, res) => {
    const productId = parseInt(req.params.id);
    const product = products.find(p => p.id === productId);

    if (product) {
        res.json(product);
    } else {
        res.status(404).json({ message: 'Product not found' });
    }
});

// POST /api/cart/add
// Add an item to the cart
app.post('/api/cart/add', (req, res) => {
    const { productId } = req.body;
    const product = products.find(p => p.id === productId);
    if (!product) {
        return res.status(404).json({ message: 'Product not found.' });
    }
    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    res.status(200).json(cart);
});

// POST /api/cart/remove
// Remove an item from the cart
app.post('/api/cart/remove', (req, res) => {
    const { productId } = req.body;
    const index = cart.findIndex(item => item.id === productId);
    if (index !== -1) {
        if (cart[index].quantity > 1) {
            cart[index].quantity--;
        } else {
            cart.splice(index, 1);
        }
    }
    res.status(200).json(cart);
});

// GET /api/cart
// Get the current cart contents
app.get('/api/cart', (req, res) => {
    res.json(cart);
});

// POST /api/checkout
// Process the order and clear the cart
app.post('/api/checkout', (req, res) => {
    if (cart.length === 0) {
        return res.status(400).json({ message: 'Cannot checkout with an empty cart.' });
    }
    cart = [];
    res.status(200).json({ message: 'Order placed successfully.' });
});

// POST /api/register
// Register a new user
app.post('/api/register', (req, res) => {
    const { username, email, password } = req.body;
    const existingUser = users.find(u => u.email === email);
    if (existingUser) {
        return res.status(409).json({ message: 'User with this email already exists.' });
    }
    const newUser = { username, email, password };
    users.push(newUser);
    res.status(201).json({ message: 'Registration successful.', user: newUser });
});

// POST /api/login
// Login a user
app.post('/api/login', (req, res) => {
    const { email, password } = req.body;
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) {
        return res.status(401).json({ message: 'Invalid email or password.' });
    }
    res.status(200).json({ message: 'Login successful.', user });
});

// Start the server
app.listen(port, () => {
    console.log(`E-commerce backend running at http://localhost:${port}`);
});
