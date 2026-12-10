const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
    return sequelize.define('Category', {
        name: {
            type: DataTypes.STRING,
            unique: true,
            allowNull: false
        }
    }, { timestamps: false });
};