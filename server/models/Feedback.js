import mongoose from "mongoose";

const feedbackSchema = new mongoose.Schema({
  rating: { type: Number, required: true, min: 1, max: 5 },
  name: { type: String, trim: true, maxlength: 80, default: "" },
  phone: { type: String, trim: true, maxlength: 20, default: "" },
  message: { type: String, trim: true, maxlength: 1000, default: "" },
  read: { type: Boolean, default: false }
}, { timestamps: true });

export default mongoose.model("Feedback", feedbackSchema);
