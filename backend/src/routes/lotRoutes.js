const express = require("express");

const {
    createLot
} = require("../controllers/lotController");

const router = express.Router();


// POST /api/lots
router.post("/", createLot);


module.exports = router;