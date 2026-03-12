const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema(
  {
    Title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
    },
    Author: {
      type: String,
      required: [true, "Author is required"],
      trim: true,
    },
    ISBN: {
      type: String,
      required: [true, "ISBN is required"],
      unique: true,
      trim: true,
    },
    Genre: {
      type: String,
      required: [true, "Genre is required"],
      trim: true,
    },
    Publisher: {
      type: String,
      required: [true, "Publisher is required"],
      trim: true,
    },
   "Publication Year": {
      type: Number,
      min: [0, "Publication year cannot be negative"],
    },
    "Total Copies": {
      type: Number,
      required: true,
      min: [1, "Total copies must be a positive number"],
    },
    "Available Copies": {
      type: Number,
      min: [0, "Available copies cannot be negative"],
      validate: {
        validator(value) {
          const totalCopies = this.get("Total Copies");
          return totalCopies === undefined || value <= totalCopies;
        },
        message: "Available copies cannot exceed total copies",
      },
    },
    "Shelf Location": {
      type: String,
      trim: true,
    },
    "Book Type": {
      type: String,
      enum: ["Reference", "Circulating"],
      default: "Circulating",
    },
    Status: {
      type: String,
      enum: ["Available", "Checked Out"],
      default: "Available",
    },
  },
  {
    timestamps: true,
  }
);

bookSchema.pre("validate", function setDefaultAvailableCopies() {
  if (this.get("Available Copies") === undefined) {
    this.set("Available Copies", this.get("Total Copies"));
  }
});

module.exports = mongoose.model("Book", bookSchema);
