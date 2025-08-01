const ex = require('express')

const app = ex()
const users = require('./product.json')
const fs = require('fs')

app.use(ex.json())
app.use(ex.urlencoded({ extended: true }))


//Get the all records from product.json
app.get('/getusers', (req, res) => {
 res.json({ success: true, data: users })
  
})

app.get('/getuser/:userid', (req, res) => {
    const userid = Number(req.params.userid);
    const founduser = users.find((u) => u.id === userid);
    console.log(founduser)
    res.status(200)
    res.json({ success: true, data: founduser, message: 'User found successfully' })


});

//create Data
app.post('/createuser', (req, res) => {
    const data = req.body;
    console.log(data);
    users.push({ ...data, id: users.length + 1 });
    fs.writeFile('./product.json', JSON.stringify(users), (err, data) => {
        res.json({ success: true, data: users, id: users.length + 1 })
    })
    res.send(users);
})
//updated data
app.patch('/updateuser/:userid', (req, res) => {
    //console.log(req.params.userid);
    const userid = Number(req.params.userid)
    const founduser = users.find((u) => u.id === userid)
    founduser.productName = req.body.productName

    if (req.body.productName) {
        founduser.productName = req.body.productName
    }
    console.log(founduser)
    fs.writeFile('./product.json', JSON.stringify(users), (err, data) => {

        res.send(founduser);
    })
})

//Delete
app.delete('/deluser/:userid', (req, res) => {
    const userid = Number(req.params.userid)

    const founduser = users.find((u) =>u.id === userid);
    if (!founduser) {
        res.status(404)
        console.log("No user with this id to delete")
        res.send('No user with this id to delete')
    }
     const deldata = delete users[userid-1]

    // Write updated users back to JSON file
     fs.writeFile('./product.json', JSON.stringify(users), (err, data) => {

        res.json({ data: founduser, message: "User deleted successfully"});

    })
})











app.listen(3000, () => {
    console.log("Server is running now");
})