import { Router } from 'express';
import { UserController } from '../controllers/user.controller.js';
import { authenticateUser } from '../middleware/auth.middleware.js';
const router = Router();
const userController = new UserController();
// All user routes require authentication
router.use(authenticateUser);
// Routes without userId - operates on current user
router.get('/profile', userController.getProfile);
router.put('/profile', userController.updateProfile);
router.post('/upgrade', userController.upgradePlan);
router.delete('/account', userController.deleteAccount);
router.get('/stats', userController.getStats);
// Routes with userId - admin can access any user
router.get('/profile/:userId', userController.getProfile);
router.put('/profile/:userId', userController.updateProfile);
router.post('/upgrade/:userId', userController.upgradePlan);
router.delete('/account/:userId', userController.deleteAccount);
router.get('/stats/:userId', userController.getStats);
export default router;
//# sourceMappingURL=user.routes.js.map