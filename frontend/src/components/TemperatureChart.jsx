import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function TemperatureChart({ data }) {
  return (
    <div>
      <h2 className="text-lg font-semibold text-slate-700 mb-4">
        Grafik Suhu Setiap Menit
      </h2>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis
            dataKey="createdAt"
            tickFormatter={(val) => val.slice(11, 16)}
            tick={{ fontSize: 12 }}
          />
          <YAxis unit="°C" tick={{ fontSize: 12 }} />
          <Tooltip
            labelFormatter={(label) => `Waktu: ${label.slice(11, 19)}`}
            formatter={(value) => [`${value} °C`, "Suhu"]}
          />
          <Line
            type="monotone"
            dataKey="value"
            stroke="#f97316"
            strokeWidth={2}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
