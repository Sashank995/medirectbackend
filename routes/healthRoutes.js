const express = require("express");
const router = express.Router();
const {
  getRecords,
  createRecord,
  getRecord,
  updateRecord,
  deleteRecord,
} = require("../controllers/healthController");

router.get("/", getRecords);
router.post("/", createRecord);
router.get("/:id", getRecord);
router.put("/:id", updateRecord);
router.delete("/:id", deleteRecord);

module.exports = router;
