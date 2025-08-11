const ex = require("express")
const app = ex()
const users = require('./product.json')
const fs = require('fs')


app.use(ex.json())
app.use(ex.urlencoded({ extended: true }))




app.get('/getallusers', (req, res) => {
    res.json({ success: true, data: users })
})

app.get('/getuser/:userid', (req, res) => {
    const userid = Number(req.params.userid);
    const founduser = users.find((u) => u.productId===userid);

    res.status(200)
    res.json({ success:true,data:founduser, message:'User found successfully' })


});

app.post('/createuser', (req, res) => {
    const data = req.body;
    console.log(data);
    users.push({ ...data, id: users.length + 1 });
    fs.writeFile('./product.json', JSON.stringify(users), (err, data) => {
        res.json({ success: true, data: users, id: users.length + 1 })
    })
    res.send(users);
})

app.patch('/updateuser/:userid', (req, res) => {
    //console.log(req.params.userid);
    const userid = Number(req.params.userid)
    const founduser = users.find((u)=>u.productId===userid)
    founduser.productName = req.body.productName
    console.log(founduser)
    res.send(founduser)
 {/*
    if (req.body.productName) {
        founduser.productName = req.body.productName
    }
    console.log(founduser)
    fs.writeFile('./product.json', JSON.stringify(users),(err,data)=>{

        res.send(founduser);
    })*/}
})




app.delete('/deluser/:userid', (req, res) => {
    const userid = Number(req.params.userid)
    console.log(users)
    const founduser = users.find((u)=>u.productId === userid);
    if (!founduser){
        res.status(404)
        console.log("No user with this id to delete")
        res.send('No user with this id to delete')
    }
     const deldata = delete users[userid-1]

    // Write updated users back to JSON file
     fs.writeFile('./product.json',JSON.stringify(users),(err,data)=>{

        res.json({data:founduser,message:"User deleted successfully"})

    })
})

    





app.listen(3000, () => {
    console.log("Server is running now");
})