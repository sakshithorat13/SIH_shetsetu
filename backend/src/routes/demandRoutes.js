const express = require("express");

const {
    createDemand,
    getBuyerDemands
} = require("../controllers/demandController");

const router = express.Router();


// POST /api/demands
router.post("/", createDemand);


// GET /api/demands/buyer/:buyer_id
router.get(
    "/buyer/:buyer_id",
    getBuyerDemands
);


module.exports = router;