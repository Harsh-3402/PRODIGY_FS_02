const express = require("express");
const dotenv = require("dotenv");
// Load env variables
dotenv.config();
const cookieParser = require("cookie-parser");
const cors = require("cors");
const connectDB = require("./config/db");
const sendEmail = require("./utils/sendEmail");
// Connect to DB
connectDB();

const app = express();

/* ======================
   MIDDLEWARES
====================== */
app.use(express.json());
app.use(cookieParser());

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

/* ======================
   ROUTES
====================== */
app.get("/", (req, res) => {
  res.send("Employee Management System API Running");
});

app.get("/test-email", async (req, res) => {
  await sendEmail({
    to: "ghayalnamrata239@gmail.com",
    subject: "Test Email",
    text: "Email system is working",
  });
  res.send("Email sent");
});

app.use("/api/auth", require("./routes/auth.routes"));
app.use("/api/employees", require("./routes/employee.routes"));

/* ======================
   ERROR HANDLER (LAST)
====================== */
app.use(require("./middleware/error.middleware"));

/* ======================
   SERVER
====================== */
const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`🚀 Server running on port ${PORT}`)
);
