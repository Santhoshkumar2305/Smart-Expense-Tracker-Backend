const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { getGeminiInsight } = require('../utils/aiHelper');

router.post('/simple-insight', auth, async (req, res) => {
    try {
        const { prompt } = req.body;
        const insight = await getGeminiInsight(prompt);
        res.json({ insight });
    } catch (error) {
        console.error(error);
        res.status(500).json({ msg: 'AI service failed' });
    }
});

router.post('/detailed-feedback', auth, async (req, res) => {
    try {
        const { prompt } = req.body;
        const insight = await getGeminiInsight(prompt);
        res.json({ insight });
    } catch (error) {
        console.error(error);
        res.status(500).json({ msg: 'AI service failed' });
    }
});

module.exports = router;