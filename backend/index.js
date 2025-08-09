const express = require("express");
const cors = require("cors");
require("dotenv").config();

const suhuRoutes = require("./routes/suhuRoutes");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/suhu", suhuRoutes);
app.use("/api", suhuRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server berjalan di port ${PORT}`));
