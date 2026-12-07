// Imports
import express, { type Express } from "express";
import mongoose from "mongoose";
import cors from "cors";
import "dotenv/config";
import Parcel from "./models/parcel";

// Main Variables
const server: Express = express();
const port: number = 3000;
const { MONGO_URI } = process.env;

// Middleware
server.use(express.urlencoded({ extended: true }));
server.use(express.json());
server.use(cors());

// Routes
server.get("/", (request, response) => {
  response.send("ParcelTrack Server Is Live");
});

// Get All Parcels
server.get("/parcels", async (request, response) => {
  try {
    const parcels = await Parcel.find();
    response.status(200).json(parcels);
  } catch (error) {
    console.log(error);
    response.status(500).send("Unable to retrieve parcels");
  }
});

// Create Parcel
server.post("/parcels", async (request, response) => {
  try {
    const parcel = await Parcel.create(request.body);

    response.status(201).json(parcel);
  } catch (error) {
    console.log(error);
    response.status(400).send("Unable to create parcel");
  }
});

// Update Parcel
server.patch("/parcels/:id", async (request, response) => {
  const { id } = request.params;

  try {
    const parcel = await Parcel.findByIdAndUpdate(id, request.body, {
      new: true,
      runValidators: true,
    });

    if (!parcel) {
      response.status(404).send("Parcel not found");
      return;
    }

    response.status(200).json(parcel);
  } catch (error) {
    console.log(error);
    response.status(400).send("Unable to update parcel");
  }
});

// Delete Parcel
server.delete("/parcels/:id", async (request, response) => {
  const { id } = request.params;

  try {
    const parcel = await Parcel.findByIdAndDelete(id);

    if (!parcel) {
      response.status(404).send("Parcel not found");
      return;
    }

    response.status(200).send("Parcel deleted successfully");
  } catch (error) {
    console.log(error);
    response.status(400).send("Unable to delete parcel");
  }
});

// Connection
if (!MONGO_URI) {
  throw new Error("MongoDB URI is missing from the .env file");
}

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("MongoDB connected successfully");

    server.listen(port, () => {
      console.log(`Server running on port ${port}`);
    });
  })
  .catch((error) => {
    console.log(error);
  });
