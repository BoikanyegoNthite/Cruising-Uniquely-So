# XAMPP Setup Guide for Cruising Uniquely So

This guide will help you connect the backend to XAMPP's MySQL database.

## Prerequisites

1. **XAMPP installed** - Download from https://www.apachefriends.org/
2. **Node.js installed** - Download from https://nodejs.org/

## Step 1: Start XAMPP Services

1. Open **XAMPP Control Panel**
2. Start **Apache** (optional, for phpMyAdmin)
3. Start **MySQL** (required)
4. Make sure MySQL shows "Running" status

## Step 2: Configure Database

1. Open **phpMyAdmin** in your browser: `http://localhost/phpmyadmin`
2. Click on **SQL** tab
3. Copy and paste the contents of `database_setup.sql`
4. Click **Go** to execute
5. The database `cruising_uniquely_so` and `users` table will be created

**OR** use MySQL command line:
```bash
mysql -u root -p < database_setup.sql
```

## Step 3: Update Configuration

Edit `config.js` if your XAMPP MySQL settings are different:

```javascript
module.exports = {
  host: 'localhost',        // Usually localhost
  user: 'root',             // Default XAMPP user
  password: '',             // Default is empty, change if you set a password
  database: 'cruising_uniquely_so',
  port: 3306                // Default MySQL port
};
```

## Step 4: Install Dependencies

Open terminal in the project folder and run:

```bash
npm install
```

This will install:
- express
- mysql2 (replaces sqlite3)
- bcryptjs
- cors
- body-parser

## Step 5: Start the Server

```bash
npm start
```

Or for development with auto-reload:

```bash
npm run dev
```

## Step 6: Verify Connection

1. Check server console for:
   ```
   ✅ Database initialized successfully
   📊 Connected to MySQL database: cruising_uniquely_so
   🚢 Server running on http://localhost:3000
   ```

2. Test the API:
   - Open browser: `http://localhost:3000/api/health`
   - Should return: `{"status":"ok","message":"Server is running","database":"Connected to MySQL"}`

## Troubleshooting

### Error: "Can't connect to MySQL server"

**Solution:**
- Make sure MySQL is running in XAMPP Control Panel
- Check if port 3306 is available
- Verify credentials in `config.js`

### Error: "Access denied for user 'root'@'localhost'"

**Solution:**
- Default XAMPP MySQL password is empty (blank)
- If you set a password, update it in `config.js`
- Reset MySQL password in XAMPP if needed

### Error: "Unknown database 'cruising_uniquely_so'"

**Solution:**
- Run the `database_setup.sql` script in phpMyAdmin
- Or manually create the database in phpMyAdmin

### Port 3306 already in use

**Solution:**
- Check if another MySQL instance is running
- Stop other MySQL services
- Or change the port in XAMPP MySQL config and update `config.js`

## Viewing Data in phpMyAdmin

1. Go to `http://localhost/phpmyadmin`
2. Select `cruising_uniquely_so` database
3. Click on `users` table to view registered users
4. Passwords are hashed for security

## Security Notes

- Default XAMPP MySQL has no password (development only)
- For production, set a strong MySQL password
- Never commit `config.js` with real passwords to Git
- Consider using environment variables for production

## Testing Registration/Login

1. Open the website: `http://localhost:3000` or open `index.html`
2. Click "Register" and create an account
3. Check phpMyAdmin to see the user in the database
4. Try logging in with the credentials

## Need Help?

- Check XAMPP logs: `C:\xampp\mysql\data\`
- Check Node.js console for error messages
- Verify MySQL is running in XAMPP Control Panel

