import Habit from "../models/Habit.js";
// @desc    Create a new habit
// @route   POST /api/habits
// @access  Private
export const createHabit = async (req, res) => {
  try {
    const { title } = req.body; 

    if (!title) {
      return res.status(400).json({ message: "Title is required" });
    }
    const habit = new Habit({
      title,
      userId: req.user._id,
    });
    const createdHabit = await habit.save();
    res.status(201).json(createdHabit);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// @desc    Get all habits for a user
// @route   GET /api/habits
// @access  Private
export const getHabits = async (req, res) => {
    try {
        const habits = await Habit.find({ userId: req.user._id });
        res.json(habits);
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
};

// @desc    Mark a habit as completed for today
// @route   PUT /api/habits/:id
// @access  Private
export const updateHabit = async (req, res) => {
    try {
        const habit = await Habit.findById(req.params.id);

        if (!habit) {
            return res.status(404).json({ message: "Habit not found" });
        }

        if (habit.userId.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: "Not authorized" });
        }

        habit.completed = true;
        await habit.save();
        res.json(habit);
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
};

// @desc    Delete a habit
// @route   DELETE /api/habits/:id
// @access  Private
export const deleteHabit = async (req, res) => {
    try {
        const habit = await Habit.findById(req.params.id);
        if (!habit) {
            return res.status(404).json({ message: "Habit not found" });
        }
        if (habit.userId.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: "Not authorized" });
        }
        await habit.remove();
        res.json({ message: "Habit removed" });
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
};

export default {
    createHabit,
    getHabits,
    updateHabit,
    deleteHabit
};
