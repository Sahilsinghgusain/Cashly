require("dotenv").config();
 const mongoose = require("mongoose");
 const app = require ("./app")

 mongoose.connect(process.env.MONGO_URL).then(()=>{
  console.log("Connected to DB")
  const PORT = process.env.PORT || 5000;
  app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`)
  })
 })
.catch((err)=>{
  console.log(err)
})