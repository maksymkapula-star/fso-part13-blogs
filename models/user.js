const { Model, DataTypes } = require('sequelize')
const { sequelize } = require('../util/db')

class User extends Model {}

User.init({
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  username: {
    type: DataTypes.STRING,
    unique: { msg: 'username must be unique' },
    allowNull: false,
    validate: { isEmail: { msg: 'username must be a valid email address' } },
  },
  name: { type: DataTypes.STRING, allowNull: false, validate: { notEmpty: { msg: 'name must not be empty' } } },
  passwordHash: { type: DataTypes.STRING },
  disabled: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
}, {
  sequelize,
  underscored: true,
  modelName: 'user',
  defaultScope: { attributes: { exclude: ['passwordHash'] } },
})

module.exports = User
