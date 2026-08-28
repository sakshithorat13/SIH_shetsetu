const supabase = require("../config/supabase");


// ======================================================
// CREATE LOT
// ======================================================

const createLot = async (req, res) => {

    try {

        const {
            farmer_id,
            crop,
            quantity_kg,
            harvest_date,
            quality_grade,
            location_lat,
            location_lng,
            district,
            photo_urls,
            created_via
        } = req.body;


        // -----------------------------------------------
        // VALIDATION
        // -----------------------------------------------

        if (!farmer_id) {
            return res.status(400).json({
                success: false,
                message: "farmer_id is required"
            });
        }

        if (!crop) {
            return res.status(400).json({
                success: false,
                message: "crop is required"
            });
        }

        if (
            quantity_kg === undefined ||
            quantity_kg === null ||
            quantity_kg <= 0
        ) {
            return res.status(400).json({
                success: false,
                message: "quantity_kg must be greater than 0"
            });
        }


        // -----------------------------------------------
        // CREATE LOT OBJECT
        // -----------------------------------------------

        const lotData = {
            farmer_id,
            crop: crop.trim().toLowerCase(),
            quantity_kg: Number(quantity_kg),

            harvest_date:
                harvest_date || null,

            quality_grade:
                quality_grade || null,

            location_lat:
                location_lat || null,

            location_lng:
                location_lng || null,

            district:
                district || null,

            photo_urls:
                photo_urls || null,

            status: "open",

            created_via:
                created_via || "form"
        };


        // -----------------------------------------------
        // INSERT INTO SUPABASE
        // -----------------------------------------------

        const { data, error } = await supabase
            .from("lots")
            .insert([lotData])
            .select()
            .single();


        if (error) {

            console.error(
                "Supabase lot creation error:",
                error
            );

            return res.status(500).json({
                success: false,
                message: "Failed to create lot",
                error: error.message
            });
        }


        // -----------------------------------------------
        // SUCCESS
        // -----------------------------------------------

        return res.status(201).json({

            success: true,

            message: "Lot created successfully",

            data: {
                lot: data
            }

        });

    }

    catch (error) {

        console.error(
            "Create lot error:",
            error
        );

        return res.status(500).json({

            success: false,

            message: "Internal server error",

            error: error.message

        });
    }
};


module.exports = {
    createLot
};