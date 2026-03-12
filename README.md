# Library Management System Backend API

This project is built for B.Tech 4th Semester MSE-1 Practical (AI308B).

## Tech Stack
- Node.js
- Express.js
- MongoDB
- Mongoose
- dotenv

## Functional Scope
- Add new books
- View all books
- View a single book by ID
- Update book details
- Delete book record
- Search books by title or author

## Project Setup
1. Install dependencies:
   npm install
2. Create environment file:
   copy .env.example .env
3. Update `.env` with your MongoDB connection string.
4. Run project in development mode:
   npm run dev
5. Run project in production mode:
   npm start

## Required Book Fields
- bookId: MongoDB auto-generated `_id`
- title
- author
- isbn (unique)
- genre
- publisher
- publicationYear
- totalCopies
- availableCopies
- shelfLocation
- bookType (Reference / Circulating)
- status (Available / Checked Out)

## API Endpoints
- POST /books
- GET /books
- GET /books/:id
- PUT /books/:id
- DELETE /books/:id
- GET /books/search/:term

## Sample Request Body (POST /books)
{
   "Title": "Artificial Intelligence Basics",
   "Author": "Stuart Russell",
   "ISBN": "9780134610993",
   "Genre": "Technology",
   "Publisher": "Pearson",
   "Publication Year": 2020,
   "Total Copies": 5,
   "Available Copies": 5,
   "Shelf Location": "A1-R2",
   "Book Type": "Circulating",
   "Status": "Available"
}

## HTTP Status Codes Used
- 200 Success
- 201 Created
- 400 Bad Request
- 404 Not Found
- 500 Server Error

## Postman Testing Checklist
Capture screenshots of:
1. POST /books (book created)
2. GET /books (all books)
3. GET /books/:id (single book)
4. PUT /books/:id (updated book)
5. DELETE /books/:id (deletion message)
6. GET /books/search/:term

## MongoDB Storage Screenshot
Take screenshot of your MongoDB collection showing inserted book documents.

## Deploy on GitHub
1. Initialize git:
   git init
2. Create `.gitignore` if needed and commit files.
3. Create repository on GitHub.
4. Push code:
   git branch -M main
   git remote add origin <your-github-repo-url>
   git push -u origin main

## Deploy on Render
1. Login to Render and click New + Web Service.
2. Connect your GitHub repository.
3. Build Command:
   npm install
4. Start Command:
   npm start
5. Add environment variable:
   MONGO_URI=<your_mongodb_connection_string>
6. Deploy and copy live API URL.

## Content for Exam Report (Word to PDF)
Include:
- Project objective and requirements
- Code screenshots
- Output screenshots
- Postman HTTP request screenshots
- MongoDB storage screenshot
- Render deployment success screenshot
- GitHub repository link
- Render deployment link
