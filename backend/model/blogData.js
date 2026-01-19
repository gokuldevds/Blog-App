import mongoose from 'mongoose';

const blogSchema = mongoose.Schema({
    title:String,
    description:String,
    imageurl:String
});

const blogModel = mongoose.model('blogs', blogSchema);
export default blogModel;