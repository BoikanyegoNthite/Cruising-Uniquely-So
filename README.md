# Cruising Uniquely So - Website

A beautiful cruise booking website with authentication, database integration, and smooth animations.

## Features

- 🎨 Beautiful, modern UI with animations
- 🔐 User registration and login with database
- 💳 PayFast payment integration
- 📱 Fully responsive design
- ✨ Smooth scroll animations and floating image effects
- 🗄️ MySQL database (XAMPP) for user management

## Setup Instructions

### 1. Start XAMPP

1. Open **XAMPP Control Panel**
2. Start **MySQL** service
3. Make sure MySQL shows "Running" status

### 2. Setup Database

**Option A: Using phpMyAdmin (Recommended)**
1. Open `http://localhost/phpmyadmin` in your browser
2. Click on **SQL** tab
3. Copy and paste contents of `database_setup.sql`
4. Click **Go** to execute

**Option B: Using MySQL Command Line**
```bash
mysql -u root -p < database_setup.sql
```

### 3. Configure Database Connection

Edit `config.js` if needed (default XAMPP settings):
- Host: `localhost`
- User: `root`
- Password: `` (empty by default)
- Port: `3306`

### 4. Install Dependencies

Make sure you have Node.js installed (v14 or higher). Then run:

```bash
npm install
```

This will install:
- Express (web server)
- mysql2 (MySQL database driver)
- bcryptjs (password hashing)
- CORS (cross-origin support)
- body-parser (request parsing)

### 5. Start the Server

```bash
npm start
```

Or for development with auto-reload:

```bash
npm run dev
```

The server will start on `http://localhost:3000`

You should see:
```
✅ Database initialized successfully
📊 Connected to MySQL database: cruising_uniquely_so
🚢 Server running on http://localhost:3000
```

### 6. Open the Website

Open `index.html` in your browser, or visit `http://localhost:3000` if running the server.

## Project Structure

```
├── index.html          # Main HTML file
├── assets/
│   ├── css/
│   │   └── styles.css # All styles and animations
│   ├── js/
│   │   └── main.js    # Frontend JavaScript
│   └── [images]       # Your images
├── server.js          # Backend Express server
├── config.js          # MySQL database configuration
├── database_setup.sql # SQL script to create database
├── package.json       # Node.js dependencies
└── XAMPP_SETUP.md    # Detailed XAMPP setup guide
```

## API Endpoints

- `POST /api/register` - Register a new user
- `POST /api/login` - Login user
- `GET /api/user/:id` - Get user by ID
- `GET /api/health` - Health check

## Database

The MySQL database uses XAMPP's MySQL server. It stores:
- User accounts (name, email, hashed password)
- Registration timestamps

**View data in phpMyAdmin:**
1. Go to `http://localhost/phpmyadmin`
2. Select `cruising_uniquely_so` database
3. Click on `users` table to view registered users

## Configuration

### PayFast Setup

Edit `assets/js/main.js` and update the PayFast configuration:

```javascript
const cfg = {
  sandbox: false, // Set to false for production
  merchant_id: 'YOUR_MERCHANT_ID',
  merchant_key: 'YOUR_MERCHANT_KEY',
  // ...
};
```

### Server Port

Change the port in `server.js`:

```javascript
const PORT = process.env.PORT || 3000;
```

## Development

- The server uses Express to serve static files and handle API requests
- MySQL database runs on XAMPP (port 3306)
- Passwords are hashed using bcryptjs
- CORS is enabled for API access
- Connection pooling for efficient database access

## Notes

- Make sure XAMPP MySQL is running before starting the server
- Run `database_setup.sql` in phpMyAdmin to create the database
- The server will automatically create the `users` table on first run
- Images should be placed in the `assets/` folder
- All animations are CSS-based for smooth performance
- View registered users in phpMyAdmin: `http://localhost/phpmyadmin`

## Troubleshooting

**Server won't start:**
- Make sure Node.js is installed
- Run `npm install` to install dependencies
- Check if port 3000 is available

**Database connection errors:**
- Make sure XAMPP MySQL is running
- Check `config.js` for correct credentials
- Verify database exists: Run `database_setup.sql` in phpMyAdmin
- Test connection: Visit `http://localhost:3000/api/health`

**"Can't connect to MySQL server":**
- Start MySQL in XAMPP Control Panel
- Check if port 3306 is available
- Verify MySQL credentials in `config.js`

**"Unknown database":**
- Run `database_setup.sql` in phpMyAdmin
- Or manually create database `cruising_uniquely_so`

See `XAMPP_SETUP.md` for detailed setup instructions.

**API connection errors:**
- Make sure the server is running on port 3000
- Check browser console for CORS errors
- Verify API_URL in `main.js` matches your server URL

## License

ISC

