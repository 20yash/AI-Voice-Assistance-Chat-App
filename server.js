const express = require('express')
const cors = require('cors');
const app = express()
const port = 3000
const path = require('path')
const OpenAI = require('openai');
const dotenv = require('dotenv');
// const dotenv =  require("dotenv/config");
// import dotenv from "dotenv";
dotenv.config();

app.use(cors());
app.use(express.json())

const mySecret = process.env.OPENAI_API_KEY;

const openai= new OpenAI({
    apiKey:mySecret
})


const messages = [];

async function main(input){
    messages.push({role:'user',content:input})
    console.log(messages)
    const completion = await openai.chat.completions.create({
        messages:messages,
        model:"gpt-4o"
    });

    console.log(completion.choices[0]?.message?.content)


    return completion.choices[0]?.message?.content;

}

// main()


//For Middleware
app.use(express.json())
app.use(cors());
app.use(express.urlencoded({extended:true}))

app.get('/',function(req,res){
    res.sendFile
})




app.post('/api',async(req,res,next)=>{
    console.log(req.body)
    const mes = await main(req.body.input)
    res.json({
        success:true,
        message:mes
    })

})

app.listen(port,()=>{
    console.log("hello")

})