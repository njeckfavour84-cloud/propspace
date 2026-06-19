const mongoose = require("mongoose");
const PropertySchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: String,
    price: { type: Number, required: true },
    city: String,
    country: String,
    type: { type: String, enum: ["Apartment", "House", "Studio"] },
    images: [String],
    isPublic: { type: Boolean, default: true },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true },
);
module.exports = mongoose.model("Property", PropertySchema);
