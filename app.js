import express, { urlencoded } from 'express'
const app=express()
import ejs from 'ejs'
import path from 'path'
import { fileURLToPath } from 'url'
import { dirname } from 'path'
import { User } from './models/user.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)


app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.set('view engine','ejs')
app.use(express.static(path.join(__dirname,"/public")))

app.get('/',(req,res)=>{
    res.render("index")
})
app.get('/read',async (req,res)=>{
    let users=await User.find();
    res.render("read",{users})
})
app.get('/delete/:id',async (req,res)=>{
    let users=await User.findOneAndDelete({_id: req.params.id});
    res.redirect("/read")
})
app.get('/edit/:id',async (req,res)=>{
    let user=await User.findOne({_id: req.params.id});
    res.render("edit",{user})
})
app.post('/update/:id',async (req,res)=>{
    let {image,name,email}=req.body;
    let user=await User.findOneAndUpdate({_id: req.params.id},{image,name,email},{new:true});
    res.redirect("/read")
})
app.post('/create',async (req,res)=>{
    let craeteduser= await User.create({
        name:req.body.name,
        email:req.body.email,
        image:req.body.image,
    })
    res.redirect("/read")
})
app.listen(3000)