ParcelTrack – Parcel Management Dashboard

Project Overview

ParcelTrack is a full-stack web application designed as an employer-targeted portfolio project for Canada Post. The application provides a centralized dashboard for monitoring parcel records and delivery statuses.

Features

View parcel records stored in a MongoDB database.

Display real-time statistics based on stored parcel records.

Identify delayed parcels using colour-coded delivery statuses.

View tracking numbers, destinations, parcel weights and expected delivery dates.

Support CRUD operations through a REST API.

Technologies Used

React

TypeScript

CSS

Node.js

Express

MongoDB

Mongoose

Axios

Installation and Setup

Clone the repository.

Run npm install in both the frontend and backend directories.

Create a .env file in the backend directory containing MONGO_URI=mongodb://127.0.0.1:27017/parceltrack.

Ensure MongoDB is running.

Run npm run seed in the backend directory to populate the database.

Run npm run dev in both the frontend and backend directories using separate terminals.

Open http://localhost:5173 in your browser.

Future Improvements

Search and filter parcel records.

Add, edit and delete parcels directly through the dashboard.

Implement employee authentication.

Integrate a live parcel tracking API.

Disclaimer

This project was developed for educational and portfolio purposes. It is not affiliated with Canada Post and uses fictional parcel data.

Author

Kieran Drebot
Computer Programming
St. Lawrence College
