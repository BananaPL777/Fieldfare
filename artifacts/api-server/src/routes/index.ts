import { Router, type IRouter } from "express";
import healthRouter from "./health";
import productsRouter from "./products";
import questionnaireRouter from "./questionnaire";
import ordersRouter from "./orders";

const router: IRouter = Router();

router.use(healthRouter);
router.use("/products", productsRouter);
router.use("/questionnaire", questionnaireRouter);
router.use("/orders", ordersRouter);

export default router;
