import axios from "axios";


const BASE_URL = "https://swapi.info/api";


export const fetchData = async (endpoint) => {
try {
const res = await axios.get(`${BASE_URL}/${endpoint}`);
return res.data;
} catch (error) {
console.error("Error fetching data:", error);
return null;
}
};