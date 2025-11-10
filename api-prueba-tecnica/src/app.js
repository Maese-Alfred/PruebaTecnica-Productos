import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import sequelize from "./config/database.js";
import productosRoutes from "./routes/productosRoutes.js";
import categoriasRoutes from "./routes/categoriasRoutes.js";

dotenv.config();
const app = express();


app.use(cors({
  origin: process.env.FRONTEND_URL || "http://localhost:5173", // dominio del front
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
}));


app.use(express.json());


app.use("/products", productosRoutes);
app.use("/categories", categoriasRoutes);

sequelize.sync({ alter: true })
  .then(() => console.log("Base de datos sincronizada"))
  .catch((err) => console.error(" Error al sincronizar DB:", err));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en el puerto ${PORT}`);
});
