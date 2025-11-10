import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const Categorias = sequelize.define("Categorias", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
}, {
  tableName: "categorias",
  timestamps: false,
});

export default Categorias;
