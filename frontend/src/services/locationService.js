import axios from "axios";


const BACKEND_URL = "http://localhost:5000";


// ======================================================
// GET DEVICE LOCATION
// ======================================================

export const getCurrentLocation = () => {

    return new Promise((resolve, reject) => {

        if (!navigator.geolocation) {

            reject(
                new Error(
                    "Geolocation is not supported by this browser."
                )
            );

            return;
        }


        navigator.geolocation.getCurrentPosition(

            (position) => {

                resolve({
                    latitude: position.coords.latitude,
                    longitude: position.coords.longitude
                });

            },

            (error) => {

                let message =
                    "Unable to get your location.";

                switch (error.code) {

                    case error.PERMISSION_DENIED:

                        message =
                            "Location permission was denied.";

                        break;

                    case error.POSITION_UNAVAILABLE:

                        message =
                            "Location information is unavailable.";

                        break;

                    case error.TIMEOUT:

                        message =
                            "Location request timed out.";

                        break;

                    default:

                        message =
                            "Unable to get your location.";

                }

                reject(new Error(message));

            },

            {
                enableHighAccuracy: true,
                timeout: 15000,
                maximumAge: 0
            }

        );

    });

};


// ======================================================
// SAVE LOCATION TO BACKEND
// ======================================================

export const saveUserLocation = async ({
    userId,
    role,
    latitude,
    longitude
}) => {

    const response = await axios.post(
        `${BACKEND_URL}/api/location`,
        {
            user_id: userId,
            role,
            latitude,
            longitude
        }
    );

    return response.data;
};


// ======================================================
// GET LOCATION + SAVE IT
// ======================================================

export const detectAndSaveLocation = async ({
    userId,
    role
}) => {

    const location = await getCurrentLocation();


    const response = await saveUserLocation({

        userId,

        role,

        latitude:
            location.latitude,

        longitude:
            location.longitude

    });


    return response;

};