'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Users', {
      id: { allowNull: false, autoIncrement: true, primaryKey: true, type: Sequelize.INTEGER },

      permalink: { type: Sequelize.STRING, allowNull: false, unique: true },

      name: { type: Sequelize.STRING, allowNull: true },

      email: { type: Sequelize.STRING, allowNull: false, unique: true },

      password: { type: Sequelize.STRING, allowNull: false },

      enabled: { type: Sequelize.BOOLEAN, allowNull: false, defaultValue: true },

      deleted: { type: Sequelize.BOOLEAN, allowNull: false, defaultValue: false, },

      createdAt: { allowNull: false, type: Sequelize.DATE, defaultValue: Sequelize.NOW },

      updatedAt: { allowNull: false, type: Sequelize.DATE, defaultValue: Sequelize.NOW }

    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('Users');
  }
};