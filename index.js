import express from "express";
import { configDotenv } from "dotenv";

const app=express()
const port =process.env.PORT
app.use(express.json())

let data=[]
let id=1

app.get("/",(req,res)=>{
    res.send("HI")
})

app.post("/data",(req,res)=>{
    const {name,price}=req.body

    const newData={id:id++,name,price}

    data.push(newData)
    res.status(200).send(newData)
})

app.get("/data",(req,res)=>{
    res.status(200).send(data)
})

app.get("/data/:id",(req,res)=>{
    const dataId=parseInt(req.params.id)
    const fetchedData=data.find(d=>d.id===dataId)

    if(!fetchedData){
        res.send("id does not exist")
    }

    res.status(200).send(fetchedData)
})

app.put("/data/:id",(req,res)=>{
    const dataId=parseInt(req.params.id)
    const index=data.findIndex(d=>d.id===dataId)

    if(index===-1){
        res.status(404).send("item not found")
    }

    const updatedData={
        ...data[index],
        ...req.body,
        id:dataId
    }
    
    data[index]=updatedData
    res.status(200).send(updatedData)
})

app.delete("/data/:id",(req,res)=>{
    const dataId=parseInt(req.params.id)
    const index=data.findIndex(d=>d.id===dataId)

    if(index===-1){
        res.status(404).send("id does not exist")
    }

    data=data.filter(d=>d.id!==dataId)

    res.status(200).send({
        message: `Item with id ${dataId} deleted successfully`,
        remainingCount: data.length
    });
})

app.listen(port,()=>[
    console.log(`listening on port ${port}`)
])