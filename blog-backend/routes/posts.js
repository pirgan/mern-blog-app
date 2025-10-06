//routes/posts.js

import express from 'express'
import Post from '../models/Post.js'

const router = express.Router()

// GET all blog posts
router.get('/', async (req, res) => {
  try {
    const posts = await Post.find().sort({ createdAt: -1 })
    res.json(posts)
  } catch (err) {
    res.status(500).json({ error: 'Server Error' })
  }
})

// POST a new blog post
router.post('/', async (req, res) => {
  const { title, content } = req.body

  try {
    const newPost = new Post({ title, content })
    await newPost.save()
    res.status(201).json(newPost)
  } catch (err) {
    res.status(400).json({ error: 'Invalid data' })
  }
})

// GET /api/posts/:id
router.get('/:id', async (req, res) => {
  try {
    const post = await Post.findById(req.params.id)
    if (!post) return res.status(404).json({ message: 'Post not found' })
    res.json(post)
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Server error' })
  }
})

router.delete('/:id', async (req, res) => {
  try {
    const deletedPost = await Post.findByIdAndDelete(req.params.id)
    if (!deletedPost) {
      return res.status(404).json({ message: 'Post not found' })
    }
    res.json({ message: 'Post deleted successfully' })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Server error' })
  }
})

export default router