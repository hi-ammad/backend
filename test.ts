import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: 'smtp.mandrillapp.com',
  port: 587,
  auth: {
    user: '...', // Mailchimp doesn't strictly check this
    pass: 'md-fLXSx_Ly1AzbkXhhDX4ZYQ' // Your actual API key
  }
});

const resetUrl = `https://your-app.com/reset-password/${''}`;

const mailOptions = {
  from: 'Support <test@email.com>',
  to: "test@gmail.com",
  subject: 'Password Reset Request',
  html: `
            <p>You requested a password reset.</p>
            <p>Click <a href="${resetUrl}">here</a> to reset your password.</p>
            <p>This link expires in 1 hour.</p>
        `
};
console.log("Sending email...");
transporter.sendMail(mailOptions).then(info => {
  console.log('Email sent: ' + info.response);
}).catch(error => {
  console.error('Error sending email: ' + error);
});
