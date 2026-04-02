import { Router, Request, Response } from 'express';
import { generateSmartTrip, getTripAlerts, UserInput } from '../services/aiService';

const router = Router();

// In-memory mock database
const users: any[] = [];
let currentTrip: any = null;

// Auth endpoints (Mock)
router.post('/auth/register', (req: Request, res: Response) => {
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

router.post('/auth/login', (req: Request, res: Response) => {
  const { username, password } = req.body;
  const user = users.find(u => u.username === username && u.password === password);
  if (!user) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  res.json({ message: 'Logged in', token: Buffer.from(username).toString('base64') });
});

// Planner endpoints
router.post('/planner/generate', (req: Request, res: Response) => {
  const input: UserInput = req.body;
  try {
    currentTrip = generateSmartTrip(input);
    res.json(currentTrip);
  } catch (error) {
    res.status(500).json({ error: 'Failed to generate trip' });
  }
});

// Endpoint to simulate real-time checking structure
router.get('/planner/alerts', (req: Request, res: Response) => {
  if (!currentTrip) {
    return res.json({ alerts: [] });
  }
  const alerts = getTripAlerts(currentTrip);
  // Send back updated alerts and optionally adjust trip if needed
  res.json({ alerts });
});

export default router;
