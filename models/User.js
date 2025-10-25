
'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class User extends Model {
  }
  User.init({
    permalink: { type: DataTypes.STRING, allowNull: false, unique: true },
    name: { type: DataTypes.STRING, allowNull: true },
    email: { type: DataTypes.STRING, allowNull: false, unique: true },
    password: { type: DataTypes.STRING, allowNull: false },
    enabled: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true },
    deleted: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false }
  },
    {
      sequelize,
      modelName: 'User',
      tableName: 'Users',
      timestamps: true,
    });
  return User;
};
