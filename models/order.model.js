module.exports = (sequelize, DataTypes) => {
  const Order = sequelize.define(
    'orders',
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      menu_item_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      order_date: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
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
      tableName: 'orders',
    }
  );

  Order.associate = (models) => {
    Order.belongsTo(models.menu_items, {
      foreignKey: 'menu_item_id',
      as: 'menuItem'
    });
  };

  return Order;
};