const express = require('express');
const router = express.Router();

class Post{
    constructor ({title, content, author},postId){
        this.postId = postId;
        this.title = title;
        this.content = content;
        this.author = author;
        this.createdAt = new Date().toISOString();
    };
    
}
const posts = [];
let nextId = 1;
router.get('/blog/:id', (req,res)=>{
    const postId = Number(req.params.id);

    const post = posts.find(p => p.postId === postId);

    if (!post) {
        return res.status(404).json({ message: "Post not found" });
    }

    res.status(200).json(post);
})


const Joi = require('joi');

const postSchema = Joi.object({
    title: Joi.string().min(3).max(100).required(),
    content: Joi.string().min(10).required(),
    author: Joi.string().min(3).max(50).required()
});

router.post('/blog', (req,res)=>{
    console.log(req.body);
    const { error } = postSchema.validate(req.body);

    if (error) {
        return res.status(400).json({ 
            message: "Validation error",
            details: error.details.map(d => d.message)
        });
    } 
    const post = new Post(req.body,nextId++);
    posts.push(post);
    res.status(201).json({
        message: "User created successfully",
        post : post
    })

})

module.exports = router;