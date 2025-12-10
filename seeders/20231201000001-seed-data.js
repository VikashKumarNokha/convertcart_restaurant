'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // Insert Restaurants
    await queryInterface.bulkInsert('restaurants', [
      { id: 1, name: 'Spice Garden', city: 'Mumbai', address: 'Andheri West, Mumbai', created_at: new Date(), updated_at: new Date() },
      { id: 2, name: 'Paradise Biryani', city: 'Hyderabad', address: 'Banjara Hills, Hyderabad', created_at: new Date(), updated_at: new Date() },
      { id: 3, name: 'Punjabi Rasoi', city: 'Delhi', address: 'Connaught Place, Delhi', created_at: new Date(), updated_at: new Date() },
      { id: 4, name: 'Coastal Curry', city: 'Bangalore', address: 'Indiranagar, Bangalore', created_at: new Date(), updated_at: new Date() },
      { id: 5, name: 'Hyderabadi Spice House', city: 'Hyderabad', address: 'Jubilee Hills, Hyderabad', created_at: new Date(), updated_at: new Date() },
      { id: 6, name: 'Tandoor Junction', city: 'Mumbai', address: 'Bandra, Mumbai', created_at: new Date(), updated_at: new Date() },
      { id: 7, name: 'Royal Flavors', city: 'Jaipur', address: 'MI Road, Jaipur', created_at: new Date(), updated_at: new Date() },
      { id: 8, name: 'South Indian Delight', city: 'Chennai', address: 'T Nagar, Chennai', created_at: new Date(), updated_at: new Date() },
      { id: 9, name: 'Pizza Palace', city: 'Pune', address: 'Koregaon Park, Pune', created_at: new Date(), updated_at: new Date() },
      { id: 10, name: 'Burger Hub', city: 'Bangalore', address: 'MG Road, Bangalore', created_at: new Date(), updated_at: new Date() },
      { id: 11, name: 'Biriyani Express', city: 'Chennai', address: 'Anna Nagar, Chennai', created_at: new Date(), updated_at: new Date() },
      { id: 12, name: 'The Food Court', city: 'Kolkata', address: 'Park Street, Kolkata', created_at: new Date(), updated_at: new Date() }
    ]);

    // Insert Menu Items
    await queryInterface.bulkInsert('menu_items', [
      // Biryani dishes
      { id: 1, restaurant_id: 1, dish_name: 'Chicken Biryani', price: 180.00, created_at: new Date(), updated_at: new Date() },
      { id: 2, restaurant_id: 2, dish_name: 'Mutton Biryani', price: 280.00, created_at: new Date(), updated_at: new Date() },
      { id: 3, restaurant_id: 5, dish_name: 'Chicken Biryani', price: 220.00, created_at: new Date(), updated_at: new Date() },
      { id: 4, restaurant_id: 11, dish_name: 'Hyderabadi Biryani', price: 250.00, created_at: new Date(), updated_at: new Date() },
      { id: 5, restaurant_id: 3, dish_name: 'Veg Biryani', price: 160.00, created_at: new Date(), updated_at: new Date() },
      
      // Pizza dishes
      { id: 6, restaurant_id: 9, dish_name: 'Margherita Pizza', price: 300.00, created_at: new Date(), updated_at: new Date() },
      { id: 7, restaurant_id: 9, dish_name: 'Pepperoni Pizza', price: 450.00, created_at: new Date(), updated_at: new Date() },
      { id: 8, restaurant_id: 12, dish_name: 'Cheese Pizza', price: 280.00, created_at: new Date(), updated_at: new Date() },
      
      // Burger dishes
      { id: 9, restaurant_id: 10, dish_name: 'Classic Burger', price: 120.00, created_at: new Date(), updated_at: new Date() },
      { id: 10, restaurant_id: 10, dish_name: 'Cheese Burger', price: 150.00, created_at: new Date(), updated_at: new Date() },
      { id: 11, restaurant_id: 12, dish_name: 'Veg Burger', price: 100.00, created_at: new Date(), updated_at: new Date() },
      
      // Tandoori dishes
      { id: 12, restaurant_id: 6, dish_name: 'Tandoori Chicken', price: 350.00, created_at: new Date(), updated_at: new Date() },
      { id: 13, restaurant_id: 7, dish_name: 'Tandoori Paneer', price: 280.00, created_at: new Date(), updated_at: new Date() },
      
      // South Indian
      { id: 14, restaurant_id: 8, dish_name: 'Masala Dosa', price: 80.00, created_at: new Date(), updated_at: new Date() },
      { id: 15, restaurant_id: 8, dish_name: 'Idli Sambar', price: 60.00, created_at: new Date(), updated_at: new Date() },
      
      // Curry dishes
      { id: 16, restaurant_id: 4, dish_name: 'Fish Curry', price: 320.00, created_at: new Date(), updated_at: new Date() },
      { id: 17, restaurant_id: 4, dish_name: 'Prawn Curry', price: 380.00, created_at: new Date(), updated_at: new Date() },
      
      // Extra items for variety
      { id: 18, restaurant_id: 1, dish_name: 'Butter Chicken', price: 290.00, created_at: new Date(), updated_at: new Date() },
      { id: 19, restaurant_id: 3, dish_name: 'Paneer Tikka', price: 240.00, created_at: new Date(), updated_at: new Date() },
      { id: 20, restaurant_id: 2, dish_name: 'Chicken Biryani', price: 200.00, created_at: new Date(), updated_at: new Date() }
    ]);

    // Generate Orders (multiple orders for each menu item with varying counts)
    const orders = [];
    let orderId = 1;

    // High order count for Chicken Biryani at Hyderabadi Spice House (id: 3)
    for (let i = 0; i < 96; i++) {
      orders.push({
        id: orderId++,
        menu_item_id: 3,
        order_date: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000),
        created_at: new Date(),
        updated_at: new Date()
      });
    }

    // High order count for Mutton Biryani at Paradise Biryani (id: 2)
    for (let i = 0; i < 85; i++) {
      orders.push({
        id: orderId++,
        menu_item_id: 2,
        order_date: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000),
        created_at: new Date(),
        updated_at: new Date()
      });
    }

    // Medium order count for other biryani items
    for (let i = 0; i < 72; i++) {
      orders.push({
        id: orderId++,
        menu_item_id: 1,
        order_date: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000),
        created_at: new Date(),
        updated_at: new Date()
      });
    }

    for (let i = 0; i < 65; i++) {
      orders.push({
        id: orderId++,
        menu_item_id: 4,
        order_date: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000),
        created_at: new Date(),
        updated_at: new Date()
      });
    }

    for (let i = 0; i < 58; i++) {
      orders.push({
        id: orderId++,
        menu_item_id: 20,
        order_date: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000),
        created_at: new Date(),
        updated_at: new Date()
      });
    }

    // Pizza orders
    for (let i = 0; i < 88; i++) {
      orders.push({
        id: orderId++,
        menu_item_id: 6,
        order_date: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000),
        created_at: new Date(),
        updated_at: new Date()
      });
    }

    for (let i = 0; i < 76; i++) {
      orders.push({
        id: orderId++,
        menu_item_id: 7,
        order_date: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000),
        created_at: new Date(),
        updated_at: new Date()
      });
    }

    for (let i = 0; i < 54; i++) {
      orders.push({
        id: orderId++,
        menu_item_id: 8,
        order_date: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000),
        created_at: new Date(),
        updated_at: new Date()
      });
    }

    // Burger orders
    for (let i = 0; i < 92; i++) {
      orders.push({
        id: orderId++,
        menu_item_id: 9,
        order_date: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000),
        created_at: new Date(),
        updated_at: new Date()
      });
    }

    for (let i = 0; i < 84; i++) {
      orders.push({
        id: orderId++,
        menu_item_id: 10,
        order_date: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000),
        created_at: new Date(),
        updated_at: new Date()
      });
    }

    for (let i = 0; i < 67; i++) {
      orders.push({
        id: orderId++,
        menu_item_id: 11,
        order_date: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000),
        created_at: new Date(),
        updated_at: new Date()
      });
    }

    // Other dishes with lower order counts
    const otherMenuItems = [5, 12, 13, 14, 15, 16, 17, 18, 19];
    otherMenuItems.forEach(menuItemId => {
      const orderCount = Math.floor(Math.random() * 40) + 20;
      for (let i = 0; i < orderCount; i++) {
        orders.push({
          id: orderId++,
          menu_item_id: menuItemId,
          order_date: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000),
          created_at: new Date(),
          updated_at: new Date()
        });
      }
    });

    await queryInterface.bulkInsert('orders', orders);
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('orders', null, {});
    await queryInterface.bulkDelete('menu_items', null, {});
    await queryInterface.bulkDelete('restaurants', null, {});
  }
};