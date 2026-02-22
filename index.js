import express, { urlencoded } from "express";
import connection from "./dbconnection.js";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.post("/help-message", async (req, res) => {
  const date = new Date();

  const options = {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
    second: "numeric",
    timeZone: "Asia/Karachi", // Replace with your desired time zone (IANA name)
  };

  const localTime = new Intl.DateTimeFormat("en-US", options).format(date);
  // let time = new Date()
  const { name, email, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).send({
      error: "All fields are required",
      success: false,
    });
  } else {
    try {
      const db = await connection();
      const collection = db.collection("help-center");
      await collection.insertOne({ name, email, message, localTime});
      res.status(200).json({
        message: "Message sent successfully",
        success: true,
      });
    } catch (err) {
      res.status(500).send({
        message: "Internal Server Error",
        success: false,
        error: err,
      });
    }
  }
});

app.listen(process.env.PORT || 3200);
