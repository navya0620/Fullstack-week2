const express = require("express");
const mongoose = require("mongoose");
const Note = require("../models/Note");
const protect = require("../middleware/auth");

const router = express.Router();

// Every route in this file requires a valid JWT
router.use(protect);

const validateId = (req, res, next) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({ message: "Invalid note id" });
  }
  next();
};

// Escape characters that have special meaning in regular expressions
const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// CREATE: POST /api/notes
router.post("/", async (req, res) => {
  try {
    const { title, content, pinned } = req.body;
    const note = await Note.create({ user: req.user._id, title, content, pinned });
    res.status(201).json(note);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// READ ALL (only my notes): GET /api/notes   optional: ?search=word
router.get("/", async (req, res) => {
  try {
    const filter = { user: req.user._id };
    if (req.query.search) {
      const pattern = new RegExp(escapeRegex(req.query.search), "i");
      filter.$or = [{ title: pattern }, { content: pattern }];
    }
    // Pinned notes first, then newest
    const notes = await Note.find(filter).sort({ pinned: -1, createdAt: -1 });
    res.json(notes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// READ ONE: GET /api/notes/:id
router.get("/:id", validateId, async (req, res) => {
  try {
    // Filtering by user too means you can never read someone else's note
    const note = await Note.findOne({ _id: req.params.id, user: req.user._id });
    if (!note) return res.status(404).json({ message: "Note not found" });
    res.json(note);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// UPDATE: PUT /api/notes/:id
router.put("/:id", validateId, async (req, res) => {
  try {
    const { title, content, pinned } = req.body;
    const note = await Note.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { title, content, pinned },
      { new: true, runValidators: true }
    );
    if (!note) return res.status(404).json({ message: "Note not found" });
    res.json(note);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE: DELETE /api/notes/:id
router.delete("/:id", validateId, async (req, res) => {
  try {
    const note = await Note.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!note) return res.status(404).json({ message: "Note not found" });
    res.json({ message: "Note deleted", id: note._id });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;