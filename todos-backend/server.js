//Express
const cors = require('cors');
require('dotenv').config({ path: './.env' });
const express = require('express');
const mongoose = require('mongoose');
//const port = 8000;

const PORT = process.env.PORT || 8000
const MONGODB_URI = process.env.MONGODB_URI;
const DB_NAME = process.env.DB_NAME;

if (!MONGODB_URI) {
  console.error("❌ MONGODB_URI is missing in .env file");
  process.exit(1);
}
mongoose.connect(MONGODB_URI, { dbName: DB_NAME })
  .then(() => console.log("✅ Connected to MongoDB Atlas"))
  .catch(err => {
    console.error("❌ MongoDB connection failed:", err);
    process.exit(1);
  });



const app = express();
app.use(express.json());
app.use(cors());

//mongoose.connect('mongodb://localhost:27017/todo-app')
//.then(()=> console.log('Connected to MongoDB'))
//.catch(err => console.error('Could not connect to MongoDB', err));
//Schema
const todoSchema = new mongoose.Schema({
    title: {type:String, required: true},
    description: {type:String, required: true}
})

//model
const todoModel = mongoose.model('Todo', todoSchema);

//post data
app.post('/todos',async (req, res)=>{
    const{title, description} = req.body;
    try{
        const newTodo = new todoModel({title, description});
       await newTodo.save();
        res.status(201).json(newTodo);
    }catch(err){
        res.status(500).json({message: err.message});
    }
         
});
//get data
app.get('/todos', async(req, res)=>{
    try{
       const todos =  await todoModel.find();
       res.json(todos);
    }catch(err){
        console.log(err);
        res.status(500).json({message: err.message});
    }
})
//update data
app.put('/todos/:id', async(req,res)=>{
    try{
        const{title,description}=req.body;
        const id=req.params.id;
    const updatedTodo=await todoModel.findByIdAndUpdate(id,
        {title,description},
        {new:true}
    )
    if(!updatedTodo){
        return res.status(404).json({message: 'Todo not found'});
    } res.json(updatedTodo)
    }catch (err){
        console.log(err);
        res.status(500).json({message: err.message});
    }
})


// delete data
app.delete('/todos/:id', async(req,res)=>{
    try{
        const id=req.params.id;
        await todoModel.findByIdAndDelete(id);
        res.status(204).end();
    }catch (err){
        console.log(err);
        res.status(500).json({message: err.message});
    }
})




app.listen(PORT, ()=>{
    console.log(`Server is running on http://localhost:${PORT}/todos` );
})