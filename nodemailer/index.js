const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  auth: {
    user: "paniyadharmaj@gmail.com",
    pass: "hsnj rkay tndb ehdd",
  },
});

transporter.sendMail({
    from : "paniyadharmaj@gmail.com",
    to : "dhanajpaniya25@gmail.com",
    subject: "Padhai Kar Le",
    html : "<h1><span style='color:red;'>Padhai</span> Kar Le!!!!!!</h1>"
}, (err, info) => {
    if(err) {
        console.log("Error: ",err);
        return;
    }
    console.log("Sent Successfully : ", info.response );
});