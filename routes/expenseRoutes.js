const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Expense = require('../models/Expense');
const User = require('../models/User');

router.get('/', auth, async (req, res) => {
    try {
        const expenses = await Expense.find({ user: req.user.id }).sort({ date: -1 });
        const user = await User.findById(req.user.id).select('budget');
        res.json({ expenses, budget: user.budget });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

router.post('/', auth, async (req, res) => {
    const { amount, category, note, date } = req.body;
    try {
        const newExpense = new Expense({ user: req.user.id, amount, category, note, date });
        const expense = await newExpense.save();
        res.json(expense);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

router.put('/:id', auth, async (req, res) => {
    const { amount, category, note, date } = req.body;
    try {
        let expense = await Expense.findById(req.params.id);
        if (!expense) return res.status(404).json({ msg: 'Expense not found' });
        if (expense.user.toString() !== req.user.id) return res.status(401).json({ msg: 'Not authorized' });

        expense = await Expense.findByIdAndUpdate(
            req.params.id,
            { $set: { amount, category, note, date } },
            { new: true }
        );
        res.json(expense);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

router.delete('/:id', auth, async (req, res) => {
    try {
        let expense = await Expense.findById(req.params.id);
        if (!expense) return res.status(404).json({ msg: 'Expense not found' });
        if (expense.user.toString() !== req.user.id) return res.status(401).json({ msg: 'Not authorized' });

        await Expense.findByIdAndDelete(req.params.id);
        res.json({ msg: 'Expense removed' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

router.put('/budget', auth, async (req, res) => {
    const { budget } = req.body;
    try {
        const user = await User.findByIdAndUpdate(
            req.user.id,
            { $set: { budget: budget } },
            { new: true }
        ).select('budget');
        res.json(user);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;