import { Router, type IRouter } from "express";
import healthRouter from "./health";
import packagesRouter from "./packages";
import servicesRouter from "./services";
import galleryRouter from "./gallery";
import testimonialsRouter from "./testimonials";
import blogRouter from "./blog";
import inquiriesRouter from "./inquiries";
import statsRouter from "./stats";

const router: IRouter = Router();

router.use(healthRouter);
router.use(packagesRouter);
router.use(servicesRouter);
router.use(galleryRouter);
router.use(testimonialsRouter);
router.use(blogRouter);
router.use(inquiriesRouter);
router.use(statsRouter);

export default router;
