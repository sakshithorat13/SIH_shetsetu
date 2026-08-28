import axios from "axios";


const BACKEND_URL = "http://localhost:5000";


export const createLot = async (lotData) => {

    const response = await axios.post(
        `${BACKEND_URL}/api/lots`,
        lotData
    );

    return response.data;
};