// User Profile Data Structure
interface UserProfile {
    id: string;
    username: string;
    email: string;
    statistics: { 
        posts: number;
        comments: number;
        likes: number;
    };
}

const users: UserProfile[] = [];

// Routes
import express from 'express';
const router = express.Router();

// GET user profile
router.get('/profile/:id', (req, res) => {
    const userId = req.params.id;
    const user = users.find(u => u.id === userId);
    if (user) {
        res.json(user);
    } else {
        res.status(404).send('User not found');
    }
});

// UPDATE user profile
router.put('/profile/:id', (req, res) => {
    const userId = req.params.id;
    const { username, email } = req.body;
    const user = users.find(u => u.id === userId);
    if (user) {
        user.username = username;
        user.email = email;
        res.json(user);
    } else {
        res.status(404).send('User not found');
    }
});

// GET user statistics
router.get('/profile/:id/statistics', (req, res) => {
    const userId = req.params.id;
    const user = users.find(u => u.id === userId);
    if (user) {
        res.json(user.statistics);
    } else {
        res.status(404).send('User not found');
    }
});

// GET all users
router.get('/users', (req, res) => {
    res.json(users);
});

export default router;
