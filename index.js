
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const fileupload = require('express-fileupload');

const Admin = require("./modals/admin.js");
const User = require("./modals/user.js");
const Turflist = require("./modals/turflist.js");
const Turfmanage = require("./modals/turfmanage.js");
const Turfbooking = require("./modals/turfbooking.js");

if (!process.env.MONGO) {
    console.error('❌ MONGO environment variable is not set. Please configure your .env file.');
    process.exit(1);
}
const MONGO_URI = process.env.MONGO + 'Turf';

mongoose.connect(MONGO_URI)
    .then(() => console.log('✅ MongoDB connected successfully'))
    .catch(err => console.error('❌ MongoDB connection error:', err.message));

const app = express();
app.use(express.json());
let PORT = process.env.PORT || 4000;

app.use(express.static(path.join(__dirname, 'public')));
app.use('/cdn/image/',express.static(path.join(__dirname, 'image')));

app.use(function (req, res, next) {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PUT, PATCH, DELETE');
    res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept, Authorization");
    res.setHeader('Access-Control-Allow-Credentials', true);
    next();
});

//user login
app.post('/login', (req, res) => {
    console.log(req.body)
    console.log(req.query)
    login(req, res)
})

//admin login
app.post('/loginadmin', (req, res) => {
    console.log(req.body)
    console.log(req.query)
    loginadmin(req, res)
})

//turf list
app.post('/loginturflist', (req, res) => {
    console.log(req.body)
    console.log(req.query)
    loginturflist(req, res)
})

//turf available
app.post('/loginturfmanage', (req, res) => {
    console.log(req.body)
    console.log(req.query)
    loginturfmanage(req, res)
})

//turfbooking
app.post('/loginturfbooking', (req, res) => {
    console.log(req.body)
    console.log(req.query)
    loginturfbooking(req, res)
})


//user sign
app.post('/signup', async (req, res) => {
    console.log(req.body)
    if (await User.findOne({ "email": req.body.email })) return res.send({ "status": 404, "data": "User already exist" })
    console.log(req.body)
    res.send({ "status": 200, "data": "User created Sus" })
    User.create(req.body);
})

//Admin sign
app.post('/signupadmin', (req, res) => {
    console.log(req.body)
    console.log(req.body)
    res.send({ "status": 200, "data": "User created Sus" })
    Admin.create(req.body);
})

//turf register
app.post('/turfregister', fileupload(), (req, res) => {
    console.log(req.body) 
    console.log(req.files)
    const file = req.files.pic;
    if(!file) return res.send({ "status": 403, "data": "Provide the turf image" })
    const filepath = './image/'+file.name;
    file.mv(filepath, (err)=>{
        if(err){
            console.log(err)
            res.send({ "status": 403, "data": "File didnt uploaded" })
        }else{
            res.send({ "status": 200, "data": "Turf added Sus" })
            Turflist.create(req.body);
        }
    })
})

//turf manage
app.post('/turfmanage', (req, res) => {
    console.log(req.body)
    console.log(req.body)
    res.send({ "status": 200, "data": "Turf status&price Sus" })
    Turfmanage.create(req.body);
})

//turf booking
app.post('/turfbooking', (req, res) => {
    console.log(req.body)
    console.log(req.body)
    res.send({ "status": 200, "data": "Turf booked Sus" })
    Turfbooking.create(req.body);
})

//user
app.get('/view', (req, res) => {
    console.log(req.body)
    console.log(req.query)
    fetchusers(req, res)
})

//admin
app.get('/viewadmin', (req, res) => {
    console.log(req.body)
    console.log(req.query)
    fetchadmin(req, res)
})

//turflistview
app.get('/turflistview', (req, res) => {
    console.log(req.body)
    console.log(req.query)
    fetchturflist(req, res)
})

//turfmanage view
app.get('/turfmanageview', (req, res) => {
    console.log(req.body)
    console.log(req.query)
    fetchturfmanage(req, res)
})

//turfbooking view
app.get('/turfbookingview', (req, res) => {
    console.log(req.body)
    console.log(req.query)
    fetchturfbooking(req, res)
})


app.get('/', (req, res) => {
    res.send("ok");
})
//user
async function login(req, res) {
    var data = await User.findOne(req.body);
    data = data || 0;
    if (data != 0) {
        data.password = '';
        res.send({ "status": 200, "data": "valid user", "user": data })
    }
    else {
        res.send({ "status": 404, "data": "invalid user" })
    }
}

//admin
app.get('/admin', (req, res) => {
    res.send("ok");
})
async function loginadmin(req, res) {
    var data = await Admin.findOne(req.body);
    data = data || 0;
    if (data != 0) {
        data.password = '';
        res.send({ "status": 200, "data": "valid user", "user": data })
    }
    else (
        res.send({ "status": 404, "data": "invalid user" })
    )
}

//turf list
app.get('/turflist', (req, res) => {
    res.send("ok");
})
async function loginturflist(req, res) {
    var data = await Turflist.findOne(req.body);
    data = data || 0;
    if (data != 0) {
        res.send({ "status": 200, "data": "valid turf" })
    }
    else (
        res.send({ "status": 404, "data": "invalid turf" })
    )
}

//turf manage
app.get('/turfmanage', (req, res) => {
    res.send("ok");
})
async function loginturfmanage(req, res) {
    var data = await Turfmanage.findOne(req.body);
    data = data || 0;
    if (data != 0) {
        res.send({ "status": 200, "data": "valid turf" })
    }
    else (
        res.send({ "status": 404, "data": "invalid turf" })
    )
}

//turf booking
app.get('/turfbooking', (req, res) => {
    res.send("ok");
})
async function loginturfbooking(req, res) {
    var data = await Turfbooking.findOne(req.body);
    data = data || 0;
    if (data != 0) {
        res.send({ "status": 200, "data": "valid turf booking" })
    }
    else (
        res.send({ "status": 404, "data": "invalid turf booking" })
    )
}

app.delete('/deleteturf', async (req, res) => {
    try {
        const tname = req.query.tname || req.body.tname;
        await Turfmanage.deleteOne({ tname: tname });
        res.json({ message: 'Turf deleted successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Failed to delete the turf' });
    }
});

app.delete('/deleteturflist', async (req, res) => {
    try {
      const name = req.body.name;
      await Turflist.deleteOne({ name: name });
      res.json({ message: 'Turf deleted successfully' });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Failed to delete the turf' });
    }
  });

app.delete('/', (req, res) => {
    console.log(req.query);
    console.log(req.body);
    datadelete(req, res)
})
app.put('/', (req, res) => {
    console.log(req.query);
    console.log(req.body);
    dataupdate(req, res)
})
//user
async function dataupdate(req, res) {
    console.log(req.query);
    console.log(req.body);
    res.send(await User.updateOne({ "id": req.query.id }, { $set: req.body }))
}

//admin
async function dataupdate(req, res) {
    console.log(req.query);
    console.log(req.body);
    res.send(await Admin.updateOne({ "id": req.query.id }, { $set: req.body }))
}

async function datadelete(req, res) {
    console.log(req.query);
    console.log(req.body);
    res.send(await User.deleteOne({ "id": req.query.id }))
}

//admin
async function datadelete(req, res) {
    console.log(req.query);
    console.log(req.body);
    res.send(await Admin.deleteOne({ "id": req.query.id }))
}


//user
async function fetchusers(req, res) {
    var data = await User.find();
    res.send({ "status": 200, "data": data });
}

//admin
async function fetchadmin(req, res) {
    var data = await Admin.find();
    res.send({ "status": 200, "data": data });
}

//turflist
async function fetchturflist(req, res) {
    var data = await Turflist.find();
    res.send({ "status": 200, "data": data });
}

//turfmanage
async function fetchturfmanage(req, res) {
    var data = await Turfmanage.find();
    res.send({ "status": 200, "data": data });
}

//turfbooking
async function fetchturfbooking(req, res) {
    var data = await Turfbooking.find();
    res.send({ "status": 200, "data": data });
}


app.delete('/user', (reg, res) => { res.send("DELETE LIST"); });
app.delete('/admin', (reg, res) => { res.send("DELETE LIST"); });
app.listen(PORT, () => console.log(`App listening on http://localhost:${PORT}/`));
