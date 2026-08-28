const express = require("express");
const cors = require("cors");

const lotRoutes = require("./routes/lotRoutes");
const locationRoutes = require("./routes/locationRoutes");
const demandRoutes =
    require("./routes/demandRoutes");
const app = express();


// ======================================================
// MIDDLEWARE
// ======================================================

app.use(cors());

app.use(express.json());

app.use("/api/location", locationRoutes);
// ======================================================
// HEALTH CHECK
// ======================================================

app.get("/health", (req, res) => {

    res.json({
        success: true,
        service: "SHESETU Backend",
        status: "running"
    });

});


// ======================================================
// LOT ROUTES
// ======================================================

app.use(
    "/api/lots",
    lotRoutes
);
app.use(
    "/api/demands",
    demandRoutes
);

// ======================================================
// 404
// ======================================================

app.use((req, res) => {

    res.status(404).json({

        success: false,

        message: "Route not found"

    });

});


module.exports = app;