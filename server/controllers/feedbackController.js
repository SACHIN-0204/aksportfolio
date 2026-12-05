import Feedback from "../models/Feedback.js";

const str = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");

// Public: any customer can leave feedback (name, phone and message are optional, rating is required)
export async function createFeedback(req, res) {
  const body = req.body || {};
  if (body.website) return res.status(201).json({ message: "Thank you for your feedback!" }); // hidden field: bots fill it in, silently drop
  const rating = Number(body.rating);
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    return res.status(400).json({ message: "Please choose a rating from 1 to 5 stars" });
  }
  const phone = str(body.phone, 20);
  if (phone && !/^[+\d][\d\s-]{6,18}$/.test(phone)) {
    return res.status(400).json({ message: "Please enter a valid phone number or leave it empty" });
  }
  await Feedback.create({ rating, name: str(body.name, 80), phone, message: str(body.message, 1000) });
  res.status(201).json({ message: "Thank you for your feedback!" });
}

// Admin: list feedback with a small summary
export async function listFeedback(_req, res) {
  const [feedback, agg] = await Promise.all([
    Feedback.find({}).sort({ createdAt: -1 }).limit(300),
    Feedback.aggregate([{ $group: { _id: null, total: { $sum: 1 }, avg: { $avg: "$rating" }, unread: { $sum: { $cond: ["$read", 0, 1] } } } }])
  ]);
  const s = agg[0] || { total: 0, avg: 0, unread: 0 };
  res.json({ feedback, summary: { total: s.total, average: Math.round(s.avg * 10) / 10, unread: s.unread } });
}

export async function markFeedbackRead(req, res) {
  const item = await Feedback.findByIdAndUpdate(req.params.id, { read: req.body?.read !== false }, { new: true });
  if (!item) return res.status(404).json({ message: "Feedback not found" });
  res.json({ feedback: item });
}

export async function deleteFeedback(req, res) {
  const item = await Feedback.findByIdAndDelete(req.params.id);
  if (!item) return res.status(404).json({ message: "Feedback not found" });
  res.json({ message: "Feedback deleted" });
}
