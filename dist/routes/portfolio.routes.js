import { Router } from 'express';
import { PortfolioController } from '../controllers/portfolio.controller.js';
import { authenticateUser, requireAdmin } from '../middleware/auth.middleware.js';
const router = Router();
const portfolioController = new PortfolioController();
router.get('/:id', portfolioController.getById);
// All portfolio routes require authentication
router.use(authenticateUser);
router.post('/', portfolioController.create);
router.get('/', requireAdmin, portfolioController.getAll);
router.put('/:id', portfolioController.update);
router.delete('/:id', portfolioController.delete);
export default router;
//# sourceMappingURL=portfolio.routes.js.map