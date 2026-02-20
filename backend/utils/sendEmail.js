const sgMail = require("@sendgrid/mail");

sgMail.setApiKey(process.env.SENDGRID_API_KEY);

const sendEmail = async ({ to, subject, text }) => {
  try {
    await sgMail.send({
      to,
      from: {
        email: process.env.SENDGRID_FROM_EMAIL,
        name: "Employee Management System",
      },
      subject,
      text,
    });
  } catch (error) {
    console.error("SendGrid Error:", error.response?.body || error);
    throw new Error("Email service failed");
  }
};

module.exports = sendEmail;
