import React from "react";

export default function LatestTemperatureCard({ temperature }) {
  return (
    <div className="bg-orange-50 border border-orange-300 rounded-2xl p-6 shadow-inner text-center hover:shadow-md transition duration-200">
      <p className="text-sm text-orange-500 font-medium">Suhu Terkini</p>
      <h2 className="text-4xl font-bold text-orange-600 mt-2">
        {temperature !== null ? `${temperature} °C` : "Loading..."}
      </h2>
      <p className="text-xs text-slate-400 mt-1">
        Setiap 1 menit otomatis diperbarui
      </p>
    </div>
  );
}
