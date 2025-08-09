import axios from "axios";

const API_URL = "http://192.168.1.100:3000/api";

export const getSuhuData = async () => {
  const res = await axios.get(`${API_URL}/suhu`);
  return res.data;
};
