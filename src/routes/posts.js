const express = require('express');
const Post = require('../models/Post');
const auth = require('../middleware/authMiddleware');

const router = express.Router();

// CREATE
router.post('/', auth, async (req, res) => {
  try {
    const post = new Post({
      ...req.body,
      user: req.user.id
    });

    await post.save();
    res.json(post);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// READ ALL
router.get('/', async (req, res) => {
  const posts = await Post.find().populate('user', 'name');
  res.json(posts);
});

// READ ONE
router.get('/:id', async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    res.json(post);
  } catch {
    res.status(404).json({ msg: "No encontrado" });
  }
});

// UPDATE
router.put('/:id', auth, async (req, res) => {
  try {
    const updated = await Post.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updated);
  } catch {
    res.status(400).json({ msg: "Error al actualizar" });
  }
});

// DELETE
router.delete('/:id', auth, async (req, res) => {
  try {
    await Post.findByIdAndDelete(req.params.id);
    res.json({ msg: "Eliminado" });
  } catch {
    res.status(400).json({ msg: "Error al eliminar" });
  }
});

module.exports = router;