import React, { useEffect, useState } from "react";
import axios from "axios";
import TemperatureChart from "../components/TemperatureChart";
import LatestTemperatureCard from "../components/LatestTemperatureCard";

export default function Dashboard() {
  const [temperatureData, setTemperatureData] = useState([]);
  const [latest, setLatest] = useState(null);

  const fetchData = async () => {
    try {
      const res = await axios.get("http://localhost:3000/api/suhu");

      const data = res.data.map((item) => {
        const waktuWIB = new Date(
          new Date(item.createdAt).getTime() + 7 * 60 * 60 * 1000
        );
        return {
          ...item,
          createdAt: waktuWIB.toISOString(), // atau .toLocaleString('id-ID', { timeZone: 'Asia/Jakarta' })
        };
      });

      setTemperatureData(data);
      setLatest(data[data.length - 1]?.value || null);
    } catch (error) {
      console.error("Gagal fetch data:", error);
    }
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-100 via-white to-slate-100 p-6">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-800 mb-6 text-center">
          🌡️ Dashboard Monitoring Suhu & Kelembaban Ruangan
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <LatestTemperatureCard temperature={latest} />
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <TemperatureChart data={temperatureData} />
        </div>
      </div>
    </div>
  );
}
