import express from 'express';
import User from '../model/UserData.js';


const router = express.Router();

router.use(express.json());


router.post('/login',async(req,res)=>{
    try{
        const user = await User.findOne({ email:req.body.email });
        if (!user) {
            // Use return to stop execution if user is not found
            return res.status(404).send({ message: "User not found" });
        }
        // SECURITY WARNING: Passwords should NEVER be stored or compared in plain text.
        // You should hash passwords during user creation and compare the hash during login.
        // Libraries like `bcryptjs` are perfect for this.
        if (user.password == req.body.password) {
            res.status(200).send({ message: "Login successful", user });
        } else {
            res.status(401).send({ message: "Invalid password" });
        }
    } catch (error) {
        console.error(error);
        res.status(500).send({message:'Error in server'});
    }
});

router.post('/user', async (req,res)=> {
    try{
        const user = req.body
        const data = await new User(user).save();
        res.status(201).send({message:"User Added", user:data});
    }
    catch (error) {
        console.error(error);
        res.status(500).send({ message: 'Failed to add User' });
    }
});

export default router;