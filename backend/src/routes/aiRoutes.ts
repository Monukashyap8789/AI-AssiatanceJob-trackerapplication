import { Router } from "express";
import { parseDescription, suggestions } from "../controllers/aiController";
import { requireAuth } from "../middleware/auth";
import { validateBody } from "../middleware/validate";
import { parseJobDescriptionSchema, resumeSuggestionsSchema } from "../validators/aiSchemas";

const router = Router();

router.use(requireAuth);

router.post("/parse-job-description", validateBody(parseJobDescriptionSchema), parseDescription);
router.post("/resume-suggestions", validateBody(resumeSuggestionsSchema), suggestions);

export default router;
