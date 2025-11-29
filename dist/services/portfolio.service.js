import prisma from '../prisma/client.js';
import { AppError } from '../middleware/error.middleware.js';
export class PortfolioService {
    async createPortfolio(userId, data) {
        // Verify template exists
        const template = await prisma.template.findUnique({
            where: { id: data.templateId },
        });
        if (!template) {
            throw new AppError('Template not found', 404);
        }
        // Check if premium template and user has access
        if (template.isPremium) {
            const user = await prisma.user.findUnique({
                where: { id: userId },
                select: { plan: true },
            });
            if (user?.plan !== 'PRO') {
                throw new AppError('This template requires a PRO plan', 403);
            }
        }
        const portfolio = await prisma.portfolio.create({
            data: {
                title: data.title,
                userId,
                templateId: data.templateId,
            },
            include: {
                template: true,
                projects: true,
            },
        });
        return portfolio;
    }
    async getPortfolios(userId) {
        const portfolios = await prisma.portfolio.findMany({
            where: { userId },
            include: {
                template: true,
                projects: {
                    select: {
                        id: true,
                        title: true,
                        coverImage: true,
                    },
                },
            },
            orderBy: {
                updatedAt: 'desc',
            },
        });
        return portfolios;
    }
    async getPortfolioById(portfolioId, userId) {
        const portfolio = await prisma.portfolio.findUnique({
            where: { id: portfolioId },
            include: {
                template: true,
                projects: {
                    include: {
                        photos: true,
                    },
                    orderBy: {
                        createdAt: 'desc',
                    },
                },
            },
        });
        if (!portfolio) {
            throw new AppError('Portfolio not found', 404);
        }
        if (portfolio.userId !== userId) {
            throw new AppError('Unauthorized to access this portfolio', 403);
        }
        return portfolio;
    }
    async updatePortfolio(portfolioId, userId, data) {
        const portfolio = await prisma.portfolio.findUnique({
            where: { id: portfolioId },
            select: { userId: true },
        });
        if (!portfolio) {
            throw new AppError('Portfolio not found', 404);
        }
        if (portfolio.userId !== userId) {
            throw new AppError('Unauthorized to update this portfolio', 403);
        }
        if (data.templateId) {
            const template = await prisma.template.findUnique({
                where: { id: data.templateId },
            });
            if (!template) {
                throw new AppError('Template not found', 404);
            }
            if (template.isPremium) {
                const user = await prisma.user.findUnique({
                    where: { id: userId },
                    select: { plan: true },
                });
                if (user?.plan !== 'PRO') {
                    throw new AppError('This template requires a PRO plan', 403);
                }
            }
        }
        const updated = await prisma.portfolio.update({
            where: { id: portfolioId },
            data,
            include: {
                template: true,
                projects: true,
            },
        });
        return updated;
    }
    async deletePortfolio(portfolioId, userId) {
        const portfolio = await prisma.portfolio.findUnique({
            where: { id: portfolioId },
            select: { userId: true },
        });
        if (!portfolio) {
            throw new AppError('Portfolio not found', 404);
        }
        if (portfolio.userId !== userId) {
            throw new AppError('Unauthorized to delete this portfolio', 403);
        }
        await prisma.portfolio.delete({
            where: { id: portfolioId },
        });
        return { message: 'Portfolio deleted successfully' };
    }
}
//# sourceMappingURL=portfolio.service.js.map