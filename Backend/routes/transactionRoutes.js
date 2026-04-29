const express = require("express")
const router = express.Router()
 const auth = require("../middleware/authMiddleware")
 const {
  addTransactions,
  getTransactions,
  deleteTransactions,
  updateTransactions
 } = require("../controllers/transactionController")

 router.post("/",auth,addTransactions);
 router.get("/",auth, getTransactions);
 router.delete("/:id",auth,deleteTransactions);
 router.put("/:id",auth,updateTransactions);
 module.exports = router;