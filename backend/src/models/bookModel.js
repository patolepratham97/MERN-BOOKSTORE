import mongoose from "mongoose";
const bookSchema = new mongoose.Schema({
    title:{
        type:String,
        author: true,
    },
    author: {
        type:String,
        required: true,
    },
    publishYear: {
        type: Number,
        required:true,
    },
},
        { timestamps:true })
const Book = mongoose.model("Book",bookSchema)
export default Book