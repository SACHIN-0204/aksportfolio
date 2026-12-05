import { Router } from "express";
import { createFeedback, listFeedback, markFeedbackRead, deleteFeedback } from "../controllers/feedbackController.js";
import { requireAdmin } from "../middleware/authMiddleware.js";
import { asyncHandler as h } from "../middleware/asyncHandler.js";
import { validateId } from "../middleware/validateId.js";

const router = Router();

// Public feedback form
router.post("/", h(createFeedback));

// Protected admin routes
router.get("/", requireAdmin, h(listFeedback));
router.patch("/:id/read", requireAdmin, validateId, h(markFeedbackRead));
router.delete("/:id", requireAdmin, validateId, h(deleteFeedback));

export default router;
