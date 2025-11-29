import { Router } from 'express';
import { TemplateController } from '../controllers/template.controller.js';
import { authenticateUser, optionalAuth, requireAdmin } from '../middleware/auth.middleware.js';
const router = Router();
const templateController = new TemplateController();
// Public routes (with optional auth to check user plan)
router.get('/', optionalAuth, templateController.getAll);
router.get('/free', templateController.getFree);
router.get('/premium', templateController.getPremium);
router.get('/:id', optionalAuth, templateController.getById);
// Admin routes (require authentication - add admin check middleware if needed)
router.post('/', authenticateUser, requireAdmin, templateController.create);
router.put('/:id', authenticateUser, requireAdmin, templateController.update);
router.delete('/:id', authenticateUser, requireAdmin, templateController.delete);
export default router;
//# sourceMappingURL=template.routes.js.map