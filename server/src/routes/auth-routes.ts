import { Router } from 'express';
import {authController} from "@/controllers/auth-controller";
const router = Router();

router.post('/auth', authController);

export default router;
