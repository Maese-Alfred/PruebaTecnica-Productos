import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";
import Categorias from "./categoriasModelo.js";

const Productos = sequelize.define("Productos", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  price: {
    type: DataTypes.FLOAT,
    allowNull: false,
  },
  category_id: {
    type: DataTypes.INTEGER,
    references: {
      model: Categorias,
      key: "id",
    },
  },
}, {
  tableName: "productos",
  timestamps: false,
});

Categorias.hasMany(Productos, { foreignKey: "category_id", as: "productos" });
Productos.belongsTo(Categorias, { foreignKey: "category_id", as: "categoria" });

export default Productos;
