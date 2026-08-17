const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') })
const nodemailer = require('nodemailer')

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.NODE_CODE_SENDING_EMAIL_ADDRESS,
        pass: process.env.NODE_CODE_SENDING_EMAIL_PASSWORD
    }
})

const sendEmail = async (to: string, subject: string, html: string) => {
    const mailOptions = {
        from: process.env.NODE_CODE_SENDING_EMAIL_ADDRESS,
        to,
        subject,
        html
    }

    try {
        await transporter.sendMail(mailOptions)
        console.log(`Email sent to ${to} with subject: ${subject}`)
    } catch (error) {
        console.error('Error sending email:', error)
    }
}



module.exports = sendEmail