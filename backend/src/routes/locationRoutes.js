const express = require("express");

const {
    updateLocation
} = require("../controllers/locationController");

const router = express.Router();


// POST /api/location
router.post("/", updateLocation);


module.exports = router;