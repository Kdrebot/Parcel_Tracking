import mongoose from "mongoose";

const Schema = mongoose.Schema;

const parcelSchema = new Schema(
  {
    trackingNumber: {
      type: String,
      required: true,
      unique: true,
    },
    sender: {
      type: String,
      required: true,
    },
    recipient: {
      type: String,
      required: true,
    },
    origin: {
      type: String,
      required: true,
    },
    destination: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: [
        "Processing",
        "In Transit",
        "Out for Delivery",
        "Delivered",
        "Delayed",
      ],
      default: "Processing",
    },
    weight: {
      type: Number,
      required: true,
      min: 0.01,
    },
    expectedDelivery: {
      type: Date,
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

export default mongoose.model("Parcel", parcelSchema, "parcels");
