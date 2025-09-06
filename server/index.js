const express = require('express');
const  cors = require('cors');
const mongoose = require('mongoose');
const fileUpload = require('express-fileupload');
const fs = require('fs-extra');
require('dotenv').config();
// console.log(process.env.DB_PASSWORD)

// internal imports
const Appointment = require('./Models/appointments')
const Doctor = require('./Models/doctors');


const app = express();

app.use(cors());
app.use(fileUpload());
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(express.static('doctors'));



const uri = `mongodb+srv://${process.env.DB_USER}:${encodeURIComponent(process.env.DB_PASSWORD)}@cluster0.epeuytn.mongodb.net/${process.env.DB_NAME}?retryWrites=true&w=majority&appName=Cluster0`

main()
.then(()=>{
    console.log('DB Connection Successful')
})
.catch(err=>console.log(err))

async function main(){
    mongoose.connect(uri)
}

app.get('/',(req,res)=>{
    res.send('server is Running')
})

app.post('/addAppointment', async(req,res)=>{
    try {
        const appointment = new Appointment(req.body);
        await appointment.save();
        res.send(appointment);
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
});


app.get('/appointments', async(req,res)=>{
  const appointments = await Appointment.find({});
  res.send(appointments)
})

app.post('/appointmentsByDate', async (req, res) => {
  try {
    const date = req.body.date; 
    const email = req.body.email;

    const doctor = await Doctor.find({email});

    const filter = {
      date:  date ,
    }

    if(doctor.length === 0){
      filter.email = email
    }

    const appointments = await Appointment.find(filter);
    res.send(appointments);
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

app.post('/addDoctor', async(req,res)=>{
  const file = req.files.file;
  const name = req.body.name;
  const email = req.body.email;
  // const filePath = `${__dirname}/doctors/${file.name}`;

  // file.mv(filePath, async(err)=>{
  //   if(err){
  //     console.log(err);
  //     res.status(500).send({msg:'Failed to Upload image'})
  //   }
    // const newImg = fs.readFileSync(filePath);
    const newImg = file.data;
    const encImg = newImg.toString('base64');

    const image = {
      contentType: file.mimetype,
      size: file.size,
      img: Buffer.from(encImg, 'base64')
    }

    const doctor = await new Doctor({
      name,
      email,
      image
    });
    await doctor.save();
    // fs.remove(filePath, err=>{
    //   if(err){
    //     console.log(err)
    //   }
      return res.send({name:file.name, path:`/${file.name}`})
    // })
  // })
    
});

app.get('/doctors',async(req,res)=>{
    const doctors = await Doctor.find({});
    res.send(doctors)
});

app.post('/isDoctor', async (req, res) => {
    try {
      const email = req.body.email;
      const doctor = await Doctor.find({email:email});
      res.send(doctor.length > 0)  
    } catch (err) {
      res.status(400).json({ success: false, error: err.message });
    }
});

app.listen(3000,()=>{
    console.log('App is running');
})