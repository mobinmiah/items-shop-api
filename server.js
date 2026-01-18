import express from "express";
import cors from "cors";
import itemsRoutes from "./routes/items.js";

const PORT = 5000;
const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/items", itemsRoutes);

app.listen(PORT, () => {
    console.log(`API running on port ${PORT}`);
});
