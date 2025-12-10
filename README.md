# Restaurant Search API

A Node.js + MySQL backend service for searching restaurants based on dish names with price filtering.

## Project Structure

```
convertcart_restaurant/
├── config/
│   └── config.js
├── migrations/
│   ├── 20231201000001-create-restaurants.js
│   ├── 20231201000002-create-menu-items.js
│   └── 20231201000003-create-orders.js
├── models/
│   ├── index.js
│   ├── restaurant.model.js
│   ├── menuItem.model.js
│   └── order.model.js
├── routes/
│   └── search.routes.js
├── controllers/
│   └── search.controller.js
├── seeders/
│   └── 20231201000001-seed-data.js
├── .env
├── .gitignore
├── package.json
├── index.js
└── README.md
```

## Prerequisites

- Node.js (v14 or higher)
- MySQL (v5.7 or higher)
- npm

## Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd convertcart_restaurant
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file from `.env`:
```bash
cp .env .env
```

4. Update `.env` with your database credentials:
```env
PORT=5000
DB_USERNAME=root
DB_PASSWORD=yourpassword
DB_DATABASE=restaurant_search
DB_HOST=localhost
DB_PORT=3306
```

5. Create the database:
```bash
mysql -u root -p
CREATE DATABASE restaurant_search;
exit;
```

6. Run migrations:
```bash
npx sequelize-cli db:migrate
```

7. Seed the database:
```bash
npx sequelize-cli db:seed:all
```

8. Start the server:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

## API Usage

### Search Dishes

**Endpoint:** `GET /search/dishes`

**Query Parameters:**
- `name` (required): Dish name to search for
- `minPrice` (required): Minimum price
- `maxPrice` (required): Maximum price

**Example Request:**
```bash
curl "http://localhost:5000/search/dishes?name=biryani&minPrice=150&maxPrice=300"
```

**Example Response:**
```json
{
  "restaurants": [
    {
      "restaurantId": 5,
      "restaurantName": "Hyderabadi Spice House",
      "city": "Hyderabad",
      "dishName": "Chicken Biryani",
      "dishPrice": 220,
      "orderCount": 96
    },
    {
      "restaurantId": 2,
      "restaurantName": "Paradise Biryani",
      "city": "Hyderabad",
      "dishName": "Mutton Biryani",
      "dishPrice": 280,
      "orderCount": 85
    }
  ]
}
```

## Database Schema

### Restaurants
- id (PK)
- name
- city
- address
- created_at
- updated_at

### MenuItems
- id (PK)
- restaurant_id (FK)
- dish_name
- price
- created_at
- updated_at

### Orders
- id (PK)
- menu_item_id (FK)
- order_date
- created_at
- updated_at

## Technologies Used

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **Sequelize** - ORM for MySQL
- **MySQL** - Database
- **dotenv** - Environment variable management


## Scripts

- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon
- `npx sequelize-cli db:migrate` - Run migrations
- `npx sequelize-cli db:migrate:undo` - Rollback last migration
- `npx sequelize-cli db:seed:all` - Run all seeders
- `npx sequelize-cli db:seed:undo:all` - Undo all seeders

## Development Notes

- The search is case-insensitive
- Results are ordered by order count (descending)
- Price range filter is mandatory
- Only top 10 results are returned
- One order contains one menu item (as per requirement)

## Testing

Test the API using curl, Postman, or any HTTP client:

```bash
# Search for biryani
curl "http://localhost:5000/search/dishes?name=biryani&minPrice=150&maxPrice=300"

# Search for pizza
curl "http://localhost:5000/search/dishes?name=pizza&minPrice=200&maxPrice=500"

# Search for burger
curl "http://localhost:5000/search/dishes?name=burger&minPrice=50&maxPrice=150"
```

## License

MIT
