module.exports = (sequelize, DataTypes) => {
  const MenuItem = sequelize.define(
    'menu_items',
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      restaurant_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      dish_name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      price: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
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
      tableName: 'menu_items',
    }
  );

  MenuItem.associate = (models) => {
    MenuItem.belongsTo(models.restaurants, {
      foreignKey: 'restaurant_id',
      as: 'restaurant'
    });

    MenuItem.hasMany(models.orders, {
      foreignKey: 'menu_item_id',
      as: 'orders'
    });
  };

  return MenuItem;
};