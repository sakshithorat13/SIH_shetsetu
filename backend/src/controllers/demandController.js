const supabase = require("../config/supabase");


// ======================================================
// CREATE DEMAND
// ======================================================

const createDemand = async (req, res) => {

    try {

        const {
            buyer_id,
            crop,
            quantity_kg,
            quality_spec,
            target_price,
            delivery_window_start,
            delivery_window_end,
            is_recurring,
            recurrence_interval
        } = req.body;


        // ------------------------------------------------
        // VALIDATION
        // ------------------------------------------------

        if (!buyer_id) {

            return res.status(400).json({
                success: false,
                message: "buyer_id is required"
            });

        }


        if (!crop || !crop.trim()) {

            return res.status(400).json({
                success: false,
                message: "crop is required"
            });

        }


        if (
            quantity_kg === undefined ||
            quantity_kg === null ||
            Number(quantity_kg) <= 0
        ) {

            return res.status(400).json({
                success: false,
                message:
                    "quantity_kg must be greater than 0"
            });

        }


        // ------------------------------------------------
        // CREATE DEMAND
        // ------------------------------------------------

        const demandData = {

            buyer_id,

            crop:
                crop.trim().toLowerCase(),

            quantity_kg:
                Number(quantity_kg),

            quality_spec:
                quality_spec || null,

            target_price:
                target_price !== undefined &&
                target_price !== null &&
                target_price !== ""
                    ? Number(target_price)
                    : null,

            delivery_window_start:
                delivery_window_start || null,

            delivery_window_end:
                delivery_window_end || null,

            is_recurring:
                is_recurring || false,

            recurrence_interval:
                recurrence_interval || null,

            status:
                "open"

        };


        // ------------------------------------------------
        // INSERT
        // ------------------------------------------------

        const { data, error } = await supabase
            .from("demands")
            .insert([demandData])
            .select()
            .single();


        if (error) {

            console.error(
                "Demand creation error:",
                error
            );

            return res.status(500).json({

                success: false,

                message:
                    "Failed to create demand",

                error:
                    error.message

            });

        }


        // ------------------------------------------------
        // SUCCESS
        // ------------------------------------------------

        return res.status(201).json({

            success: true,

            message:
                "Demand posted successfully",

            data: {
                demand: data
            }

        });

    }

    catch (error) {

        console.error(
            "Create demand error:",
            error
        );

        return res.status(500).json({

            success: false,

            message:
                "Internal server error",

            error:
                error.message

        });

    }

};


// ======================================================
// GET BUYER DEMANDS
// ======================================================

const getBuyerDemands = async (req, res) => {

    try {

        const { buyer_id } = req.params;


        if (!buyer_id) {

            return res.status(400).json({

                success: false,

                message:
                    "buyer_id is required"

            });

        }


        const { data, error } = await supabase

            .from("demands")

            .select("*")

            .eq("buyer_id", buyer_id)

            .order(
                "created_at",
                {
                    ascending: false
                }
            );


        if (error) {

            return res.status(500).json({

                success: false,

                message:
                    "Failed to fetch demands",

                error:
                    error.message

            });

        }


        return res.json({

            success: true,

            data: {
                demands: data
            }

        });

    }

    catch (error) {

        return res.status(500).json({

            success: false,

            message:
                "Internal server error",

            error:
                error.message

        });

    }

};


module.exports = {
    createDemand,
    getBuyerDemands
};