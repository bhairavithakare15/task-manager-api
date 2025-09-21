const { Sequelize } = require('sequelize');

// Replace with your own database details
const sequelize = new Sequelize('task_manager', 'root', 'examplepassword', {
  host: 'localhost',
  dialect: 'mysql'
});

module.exports = sequelize;
