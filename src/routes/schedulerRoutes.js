const express = require("express");
const router = express.Router();

const { scheduleVehicles } =
require("../controllers/schedulerController");

router.post("/schedule", scheduleVehicles);

module.exports = router;