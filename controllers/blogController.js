const Blog = require('../models/Blog');

// Create Blog
exports.createBlog = async (req, res) => {
    try {
        const { title, content, author } = req.body;
        const newBlog = new Blog({ title, content, author });
        await newBlog.save();
        res.status(201).json({ message: 'Blog created successfully', blog: newBlog });
    } catch (err) {
        res.status(500).json({ error: 'Server error' });
    }
};

// Get All Blogs
exports.getAllBlogs = async (req, res) => {
    try {
        const blogs = await Blog.find();
        res.json({ message: 'All blogs fetched successfully', blogs });
    } catch (err) {
        res.status(500).json({ error: 'Server error' });
    }
};

// Get Single Blog by ID
exports.getBlogById = async (req, res) => {
    try {
        const blog = await Blog.findById(req.params.id);
        if (!blog) return res.status(404).json({ error: 'Blog not found' });
        res.json({ message: 'Blog fetched successfully', blog });
    } catch (err) {
        res.status(500).json({ error: 'Server error' });
    }
};

// Update Blog
exports.updateBlog = async (req, res) => {
    try {
        const { title, content } = req.body;
        const blog = await Blog.findByIdAndUpdate(
            req.params.id,
            { title, content },
            { new: true }
        );
        if (!blog) return res.status(404).json({ error: 'Blog not found' });
        res.json({ message: 'Blog updated successfully', blog });
    } catch (err) {
        res.status(500).json({ error: 'Server error' });
    }
};

// Delete Blog
exports.deleteBlog = async (req, res) => {
    try {
        const blog = await Blog.findByIdAndDelete(req.params.id);
        if (!blog) return res.status(404).json({ error: 'Blog not found' });
        res.json({ message: 'Blog deleted successfully' });
    } catch (err) {
        res.status(500).json({ error: 'Server error' });
    }
};
