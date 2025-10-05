const express = require('express');
const router = express.Router();
const {
    createBlog,
    getAllBlogs,
    getBlogById,
    updateBlog,
    deleteBlog
} = require('../controllers/blogController');

// Create
router.post('/create', createBlog);

// Read All
router.get('/', getAllBlogs);

// Read Single
router.get('/:id', getBlogById);

// Update
router.put('/update/:id', updateBlog);

// Delete
router.delete('/delete/:id', deleteBlog);

module.exports = router;
