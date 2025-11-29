import { Router } from 'express';
import { ProjectController } from '../controllers/project.controller.js';
import { authenticateUser } from '../middleware/auth.middleware.js';
const router = Router();
const projectController = new ProjectController();
// All project routes require authentication
router.use(authenticateUser);
router.post('/', projectController.create);
router.get('/portfolio/:portfolioId', projectController.getByPortfolio);
router.get('/:id', projectController.getById);
router.put('/:id', projectController.update);
router.delete('/:id', projectController.delete);
export default router;
//# sourceMappingURL=project.routes.js.map