import { Router } from 'express';
import { PhotoController } from '../controllers/photo.controller.js';
import { authenticateUser } from '../middleware/auth.middleware.js';
const router = Router();
const photoController = new PhotoController();
// All photo routes require authentication
router.use(authenticateUser);
router.post('/', photoController.add);
router.post('/bulk', photoController.addMultiple);
router.get('/project/:projectId', photoController.getByProject);
router.put('/:id', photoController.update);
router.delete('/:id', photoController.delete);
export default router;
//# sourceMappingURL=photo.routes.js.map