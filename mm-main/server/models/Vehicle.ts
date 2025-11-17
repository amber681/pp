import mongoose from "mongoose";

const vehicleSchema = new mongoose.Schema(
  {
    vehicleNumber: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      uppercase: true,
    },
    entryTime: {
      type: Date,
      default: () => new Date(),
    },
    exitTime: {
      type: Date,
      default: null,
    },
    status: {
      type: String,
      enum: ["parked", "exited"],
      default: "parked",
    },
  },
  { timestamps: true },
);

export const Vehicle = mongoose.model("Vehicle", vehicleSchema);
