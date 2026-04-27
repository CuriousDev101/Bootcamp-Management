import { Router } from "express";
import { protect, restrictTo, restrictTo } from "../middlewares/auth.middleware";
import { createBootcamp, getBootcamp, getBootcampDetail, getBootcampEnrollments, getBootcampInstructors, createInstructorAssignment, getBootcampGroups, getBootcampResources, getBootcamps, getBootcampSessions, getBootcampStatistics, getBootcampTasks, updateBootcamp , deleteBootcamp, updateInstructorAssignment, revokeInstructorAssignment } from "../controllers/bootcamp.controller";

const router: Router = Router();

router.use(protect);

// List and create bootcamps
router.post("/", restrictTo("division_admin", "super_admin"), createBootcamp);
router.get("/", getBootcamps);

// Bootcamp detail and overview (MUST come before /:id to avoid route collision)
router.get("/:id", getBootcampDetail);

// Bootcamp-centric queries (specific routes before generic /:id)
router.get("/:id/sessions", getBootcampSessions);
router.get("/:id/resources", getBootcampResources);
router.get("/:id/groups", getBootcampGroups);
router.get("/:id/tasks", getBootcampTasks);
router.get("/:id/enrollments", getBootcampEnrollments);
router.get("/:id/statistics", getBootcampStatistics);

router.post("/:id/instructors", restrictTo("division_admin"), createInstructorAssignment);
router.get("/:id/instructors", getBootcampInstructors);
router.patch("/:id/instructors/:assignmentId", restrictTo("division_admin"), updateInstructorAssignment);
router.delete("/:id/instructors/:assignmentId", restrictTo("division_admin"), revokeInstructorAssignment);

// Single bootcamp operations (generic route comes last)
router.get("/:id", getBootcamp);
router.patch("/:id", restrictTo("division_admin", "super_admin"), updateBootcamp);

router.delete("/:id", restrictTo("division_admin", "super_admin"), deleteBootcamp);

export default router;
