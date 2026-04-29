const express = require("express");
 const cors = require("cors")

 const authRoutes = require("./routes/authRoutes")
 const transactionRoutes = require("./routes/transactionRoutes")

 const app = express();

 app.use(cors());
 app.use(express.json());

// auth Routes

 app.use("/api/auth",authRoutes)


 // transaction Routes
app.use("/api/transactions", transactionRoutes); 

 app.get("/",(req,res)=>{
  res.send("API working")
 })
 module.exports = app;