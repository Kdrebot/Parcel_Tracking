import mongoose from "mongoose";
import "dotenv/config";
import Parcel from "./models/parcel";

const { MONGO_URI } = process.env;

const parcels = [
  {
    trackingNumber: "PT-10001",
    sender: "John Smith",
    recipient: "Jane Wilson",
    origin: "Kingston, ON",
    destination: "Toronto, ON",
    status: "Delivered",
    weight: 2.5,
    expectedDelivery: "2026-12-05",
  },
  {
    trackingNumber: "PT-10002",
    sender: "Michael Brown",
    recipient: "Sarah Davis",
    origin: "Ottawa, ON",
    destination: "Kingston, ON",
    status: "In Transit",
    weight: 4.2,
    expectedDelivery: "2026-12-09",
  },
  {
    trackingNumber: "PT-10003",
    sender: "Emily Johnson",
    recipient: "Daniel White",
    origin: "Toronto, ON",
    destination: "Montreal, QC",
    status: "Delayed",
    weight: 1.8,
    expectedDelivery: "2026-12-06",
  },
  {
    trackingNumber: "PT-10004",
    sender: "Robert Taylor",
    recipient: "Jessica Martin",
    origin: "Belleville, ON",
    destination: "Kingston, ON",
    status: "Out for Delivery",
    weight: 3.1,
    expectedDelivery: "2026-12-07",
  },
  {
    trackingNumber: "PT-10005",
    sender: "David Anderson",
    recipient: "Ashley Thompson",
    origin: "Montreal, QC",
    destination: "Ottawa, ON",
    status: "Processing",
    weight: 0.8,
    expectedDelivery: "2026-12-11",
  },
  {
    trackingNumber: "PT-10006",
    sender: "James Clark",
    recipient: "Amanda Lewis",
    origin: "Vancouver, BC",
    destination: "Toronto, ON",
    status: "In Transit",
    weight: 6.4,
    expectedDelivery: "2026-12-12",
  },
  {
    trackingNumber: "PT-10007",
    sender: "Matthew Walker",
    recipient: "Laura Hall",
    origin: "Calgary, AB",
    destination: "Ottawa, ON",
    status: "Delayed",
    weight: 5.2,
    expectedDelivery: "2026-12-04",
  },
  {
    trackingNumber: "PT-10008",
    sender: "Andrew Young",
    recipient: "Rachel King",
    origin: "Kingston, ON",
    destination: "Belleville, ON",
    status: "Delivered",
    weight: 1.2,
    expectedDelivery: "2026-12-06",
  },
];

async function seedDatabase() {
  if (!MONGO_URI) {
    throw new Error("MongoDB URI is missing");
  }

  try {
    await mongoose.connect(MONGO_URI);

    console.log("MongoDB connected successfully");

    await Parcel.init();

    for (const parcel of parcels) {
      const existingParcel = await Parcel.findOne({
        trackingNumber: parcel.trackingNumber,
      });

      if (!existingParcel) {
        await Parcel.create(parcel);
      }
    }

    console.log("Sample parcels inserted successfully");
  } catch (error) {
    console.log(error);
  } finally {
    await mongoose.disconnect();
  }
}

seedDatabase();
