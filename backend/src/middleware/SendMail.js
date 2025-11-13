// import nodemailer from 'nodemailer'

// const transport= nodemailer.createTransport({
//     service: 'gmail',
//     auth:{
//         user:process.env.NODE_CODE_SENDING_EMAIL_ADDRESS,
//         pass:process.env.NODE_CODE_SENDING_PASSWORD,
//     }
// })
// export default transport
import dotenv from 'dotenv'
dotenv.config()
import nodemailer from 'nodemailer'

const transport = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true,
  auth: {
    user: process.env.NODE_CODE_SENDING_EMAIL_ADDRESS,
    pass: process.env.NODE_CODE_SENDING_PASSWORD,
  },
  tls: {
    rejectUnauthorized: false,
  },
});

export default transport