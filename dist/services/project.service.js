import prisma from '../prisma/client.js';
import { AppError } from '../middleware/error.middleware.js';
export class ProjectService {
    async createProject(userId, data) {
        // Verify portfolio ownership
        const portfolio = await prisma.portfolio.findUnique({
            where: { id: data.portfolioId },
            select: { userId: true },
        });
        if (!portfolio) {
            throw new AppError('Portfolio not found', 404);
        }
        if (portfolio.userId !== userId) {
            throw new AppError('Unauthorized to add projects to this portfolio', 403);
        }
        const project = await prisma.project.create({
            data: {
                title: data.title,
                description: data.description,
                coverImage: data.coverImage,
                portfolioId: data.portfolioId,
            },
            include: {
                photos: true,
            },
        });
        return project;
    }
    async getProjectsByPortfolio(portfolioId, userId) {
        const portfolio = await prisma.portfolio.findUnique({
            where: { id: portfolioId },
            select: { userId: true },
        });
        if (!portfolio) {
            throw new AppError('Portfolio not found', 404);
        }
        if (portfolio.userId !== userId) {
            throw new AppError('Unauthorized to access this portfolio', 403);
        }
        const projects = await prisma.project.findMany({
            where: { portfolioId },
            include: {
                photos: true,
            },
            orderBy: {
                createdAt: 'desc',
            },
        });
        return projects;
    }
    async getProjectById(projectId, userId) {
        const project = await prisma.project.findUnique({
            where: { id: projectId },
            include: {
                photos: {
                    orderBy: {
                        createdAt: 'asc',
                    },
                },
                portfolio: {
                    select: {
                        userId: true,
                        title: true,
                    },
                },
            },
        });
        if (!project) {
            throw new AppError('Project not found', 404);
        }
        if (project.portfolio.userId !== userId) {
            throw new AppError('Unauthorized to access this project', 403);
        }
        return project;
    }
    async updateProject(projectId, userId, data) {
        const project = await prisma.project.findUnique({
            where: { id: projectId },
            include: {
                portfolio: {
                    select: { userId: true },
                },
            },
        });
        if (!project) {
            throw new AppError('Project not found', 404);
        }
        if (project.portfolio.userId !== userId) {
            throw new AppError('Unauthorized to update this project', 403);
        }
        const updated = await prisma.project.update({
            where: { id: projectId },
            data,
            include: {
                photos: true,
            },
        });
        return updated;
    }
    async deleteProject(projectId, userId) {
        const project = await prisma.project.findUnique({
            where: { id: projectId },
            include: {
                portfolio: {
                    select: { userId: true },
                },
            },
        });
        if (!project) {
            throw new AppError('Project not found', 404);
        }
        if (project.portfolio.userId !== userId) {
            throw new AppError('Unauthorized to delete this project', 403);
        }
        await prisma.project.delete({
            where: { id: projectId },
        });
        return { message: 'Project deleted successfully' };
    }
}
//# sourceMappingURL=project.service.js.map