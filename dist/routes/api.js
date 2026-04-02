"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const aiService_1 = require("../services/aiService");
const router = (0, express_1.Router)();
// In-memory mock database
const users = [];
let currentTrip = null;
// Auth endpoints (Mock)
router.post('/auth/register', (req, res) => {
    const { username, password } = req.body;
    if (!username || !password) {
        return res.status(400).json({ error: 'Username and password required' });
    }
    const exists = users.find(u => u.username === username);
    if (exists) {
        return res.status(400).json({ error: 'User already exists' });
    }
    users.push({ username, password });
    res.json({ message: 'User created', token: Buffer.from(username).toString('base64') });
});
router.post('/auth/login', (req, res) => {
    const { username, password } = req.body;
    const user = users.find(u => u.username === username && u.password === password);
    if (!user) {
        return res.status(401).json({ error: 'Invalid credentials' });
    }
    res.json({ message: 'Logged in', token: Buffer.from(username).toString('base64') });
});
// Planner endpoints
router.post('/planner/generate', (req, res) => {
    const input = req.body;
    try {
        currentTrip = (0, aiService_1.generateSmartTrip)(input);
        res.json(currentTrip);
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to generate trip' });
    }
});
// Endpoint to simulate real-time checking structure
router.get('/planner/alerts', (req, res) => {
    if (!currentTrip) {
        return res.json({ alerts: [] });
    }
    const alerts = (0, aiService_1.getTripAlerts)(currentTrip);
    // Send back updated alerts and optionally adjust trip if needed
    res.json({ alerts });
});
exports.default = router;
