import prisma from '../prisma/client.js';
import { AppError } from '../middleware/error.middleware.js';
import { Plan } from '../generated/prisma/index.js';
export class UserService {
    async getUserById(userId) {
        const user = await prisma.user.findUnique({
            where: { id: userId },
            select: {
                id: true,
                name: true,
                email: true,
                emailVerified: true,
                image: true,
                role: true,
                bio: true,
                plan: true,
                createdAt: true,
                updatedAt: true,
                portfolios: {
                    select: {
                        id: true,
                        title: true,
                        createdAt: true,
                    },
                },
            },
        });
        if (!user) {
            throw new AppError('User not found', 404);
        }
        return user;
    }
    async updateUser(userId, data) {
        const user = await prisma.user.update({
            where: { id: userId },
            data,
            select: {
                id: true,
                name: true,
                email: true,
                bio: true,
                image: true,
                plan: true,
            },
        });
        return user;
    }
    async upgradePlan(userId, plan) {
        const user = await prisma.user.update({
            where: { id: userId },
            data: { plan },
            select: {
                id: true,
                plan: true,
            },
        });
        return user;
    }
    async deleteUser(userId) {
        await prisma.user.delete({
            where: { id: userId },
        });
        return { message: 'User deleted successfully' };
    }
    async getUserStats(userId) {
        const portfolioCount = await prisma.portfolio.count({
            where: { userId },
        });
        const projectCount = await prisma.project.count({
            where: {
                portfolio: {
                    userId,
                },
            },
        });
        const photoCount = await prisma.photo.count({
            where: {
                project: {
                    portfolio: {
                        userId,
                    },
                },
            },
        });
        return {
            portfolios: portfolioCount,
            projects: projectCount,
            photos: photoCount,
        };
    }
}
//# sourceMappingURL=user.service.js.map