import mongoose from "mongoose";

const parkingSpaceSchema = new mongoose.Schema(
  {
    totalSpaces: {
      type: Number,
      required: true,
      default: 100,
      min: 1,
    },
    lastUpdated: {
      type: Date,
      default: () => new Date(),
    },
  },
  { timestamps: true },
);

// Virtual field for occupied spaces count
parkingSpaceSchema.virtual("occupiedSpaces").get(function () {
  return 0; // This will be calculated from vehicles count
});

parkingSpaceSchema.virtual("availableSpaces").get(function () {
  return this.totalSpaces; // This will be calculated
});

export const ParkingSpace = mongoose.model("ParkingSpace", parkingSpaceSchema);
