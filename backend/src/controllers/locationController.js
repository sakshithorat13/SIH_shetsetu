

// ======================================================
// UPDATE USER LOCATION
// ======================================================

const updateLocation = async (req, res) => {

    try {

        const {
            user_id,
            role,
            latitude,
            longitude
        } = req.body;


        // ------------------------------------------------
        // VALIDATION
        // ------------------------------------------------

        if (!user_id) {

            return res.status(400).json({
                success: false,
                message: "user_id is required"
            });

        }


        if (!role) {

            return res.status(400).json({
                success: false,
                message: "role is required"
            });

        }


        if (
            latitude === undefined ||
            longitude === undefined
        ) {

            return res.status(400).json({
                success: false,
                message: "latitude and longitude are required"
            });

        }


        // ------------------------------------------------
        // VALIDATE COORDINATES
        // ------------------------------------------------

        const lat = Number(latitude);
        const lng = Number(longitude);


        if (
            Number.isNaN(lat) ||
            Number.isNaN(lng)
        ) {

            return res.status(400).json({
                success: false,
                message: "Invalid latitude or longitude"
            });

        }


        if (lat < -90 || lat > 90) {

            return res.status(400).json({
                success: false,
                message: "Invalid latitude"
            });

        }


        if (lng < -180 || lng > 180) {

            return res.status(400).json({
                success: false,
                message: "Invalid longitude"
            });

        }


        // ------------------------------------------------
        // FARMER
        // ------------------------------------------------

        if (role === "farmer") {

            const { data, error } = await supabase
                .from("farmer_profiles")
                .update({
                    latitude: lat,
                    longitude: lng
                })
                .eq("user_id", user_id)
                .select()
                .single();


            if (error) {

                console.error(
                    "Farmer location update error:",
                    error
                );

                return res.status(500).json({
                    success: false,
                    message: "Failed to save farmer location",
                    error: error.message
                });

            }


            return res.json({

                success: true,

                message: "Farmer location updated successfully",

                data: {
                    location: {
                        latitude: data.latitude,
                        longitude: data.longitude
                    }
                }

            });

        }


        // ------------------------------------------------
        // INSTITUTIONAL BUYER
        // ------------------------------------------------

        if (role === "institutional_buyer") {

            const { data, error } = await supabase
                .from("institutional_buyer_profiles")
                .update({
                    latitude: lat,
                    longitude: lng
                })
                .eq("user_id", user_id)
                .select()
                .single();


            if (error) {

                console.error(
                    "Buyer location update error:",
                    error
                );

                return res.status(500).json({
                    success: false,
                    message: "Failed to save buyer location",
                    error: error.message
                });

            }


            return res.json({

                success: true,

                message: "Buyer location updated successfully",

                data: {
                    location: {
                        latitude: data.latitude,
                        longitude: data.longitude
                    }
                }

            });

        }


        // ------------------------------------------------
        // INVALID ROLE
        // ------------------------------------------------

        return res.status(400).json({

            success: false,

            message:
                "Location update is supported only for farmer and institutional_buyer"

        });

    }

    catch (error) {

        console.error(
            "Location update error:",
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
    updateLocation
};