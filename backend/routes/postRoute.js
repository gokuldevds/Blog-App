import express from 'express';
import Blog from '../model/blogData.js';

const router = express.Router();

//get all blogs
router.get('/', async (req, res) => {
    try {
        const data = await Blog.find();
        res.status(200).send(data);
    } catch (error) {
       console.error(error);
       res.status(500).send("Error fetching blogs");
    }
});

//post
router.post('/add', async (req, res) => {
    try {
        const post = req.body;
        const data = await new Blog(post).save();
        res.status(201).send({message:"blog added", blog:data});
    } catch (error) {
        console.error(error);
        res.status(500).send("Failed to add blog");
    }
});

//delete
router.delete('/delete/:id', async (req, res) => {
    try {
        const id = req.params.id;
        await Blog.findByIdAndDelete(id);
        res.status(200).send({ message: "Blog deleted" });
    } catch (error) {
        console.error(error);
        res.status(500).send("Failed to delete blog");
    }
});

//update
router.put('/update/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const updatedData = req.body;
        await Blog.findByIdAndUpdate(id, updatedData);
        res.status(200).send({ message: "Blog updated" });
    } catch (error) {
        console.error(error);
        res.status(500).send("Failed to update blog");
    }
});

export default router;
