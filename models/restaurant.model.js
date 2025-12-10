module.exports = (sequelize, DataTypes) => {
  const Restaurant = sequelize.define(
    'restaurants',
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      city: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      address: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      created_at: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
      updated_at: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
    },
    {
      timestamps: false,
      tableName: 'restaurants',
    }
  );

  Restaurant.associate = (models) => {
    Restaurant.hasMany(models.menu_items, {
      foreignKey: 'restaurant_id',
      as: 'menuItems'
    });
  };

  return Restaurant;
};