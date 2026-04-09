import { Router } from "express";
import {
  createApplication,
  deleteApplication,
  listApplications,
  updateApplication,
  updateApplicationStatus
} from "../controllers/applicationController";
import { requireAuth } from "../middleware/auth";
import { validateBody } from "../middleware/validate";
import { applicationSchema, statusUpdateSchema } from "../validators/applicationSchemas";

const router = Router();

router.use(requireAuth);

router.get("/", listApplications);
router.post("/", validateBody(applicationSchema), createApplication);
router.put("/:id", validateBody(applicationSchema), updateApplication);
router.patch("/:id/status", validateBody(statusUpdateSchema), updateApplicationStatus);
router.delete("/:id", deleteApplication);

export default router;
