require("dotenv").config();
const express = require('express')
const app = express();
const twilio = require("twilio");

const cors = require("cors");

const client = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('backend is running');
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
})



  app.post("/send-otp", async (req, res) => {
  const { phone } = req.body;

  console.log("phone:", phone);

  res.json({
    success: true
  });
});

