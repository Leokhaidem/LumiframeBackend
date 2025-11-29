import { UserService } from '../services/user.service.js';
import { Plan } from '../generated/prisma/index.js';
import { getAuthorizedUserId } from '../lib/authorization.js';
const userService = new UserService();
export class UserController {
    async getProfile(req, res, next) {
        try {
            const userId = getAuthorizedUserId(req, req.params.userId);
            const user = await userService.getUserById(userId);
            res.json({ status: 'success', data: user });
        }
        catch (error) {
            next(error);
        }
    }
    async updateProfile(req, res, next) {
        try {
            const userId = getAuthorizedUserId(req, req.params.userId);
            const { name, bio, image } = req.body;
            const user = await userService.updateUser(userId, {
                name,
                bio,
                image,
            });
            res.json({ status: 'success', data: user });
        }
        catch (error) {
            next(error);
        }
    }
    async upgradePlan(req, res, next) {
        try {
            const userId = getAuthorizedUserId(req, req.params.userId);
            const { plan } = req.body;
            if (!Object.values(Plan).includes(plan)) {
                return res.status(400).json({
                    status: 'error',
                    message: 'Invalid plan type',
                });
            }
            const user = await userService.upgradePlan(userId, plan);
            res.json({ status: 'success', data: user });
        }
        catch (error) {
            next(error);
        }
    }
    async deleteAccount(req, res, next) {
        try {
            const userId = getAuthorizedUserId(req, req.params.userId);
            const result = await userService.deleteUser(userId);
            res.json({ status: 'success', data: result });
        }
        catch (error) {
            next(error);
        }
    }
    async getStats(req, res, next) {
        try {
            const userId = getAuthorizedUserId(req, req.params.userId);
            const stats = await userService.getUserStats(userId);
            res.json({ status: 'success', data: stats });
        }
        catch (error) {
            next(error);
        }
    }
}
//# sourceMappingURL=user.controller.js.map