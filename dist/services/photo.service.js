import prisma from '../prisma/client.js';
import { AppError } from '../middleware/error.middleware.js';
export class PhotoService {
    async addPhoto(userId, data) {
        // Verify project ownership
        const project = await prisma.project.findUnique({
            where: { id: data.projectId },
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
            throw new AppError('Unauthorized to add photos to this project', 403);
        }
        const photo = await prisma.photo.create({
            data: {
                projectId: data.projectId,
                imageUrl: data.imageUrl,
                ...(data.caption !== undefined && { caption: data.caption }),
            },
        });
        return photo;
    }
    async addMultiplePhotos(userId, projectId, photos) {
        // Verify project ownership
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
            throw new AppError('Unauthorized to add photos to this project', 403);
        }
        const createdPhotos = await prisma.photo.createMany({
            data: photos.map(photo => ({
                projectId,
                imageUrl: photo.imageUrl,
                ...(photo.caption !== undefined && { caption: photo.caption }),
            })),
        });
        return createdPhotos;
    }
    async getPhotosByProject(projectId, userId) {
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
            throw new AppError('Unauthorized to access this project', 403);
        }
        const photos = await prisma.photo.findMany({
            where: { projectId },
            orderBy: {
                createdAt: 'asc',
            },
        });
        return photos;
    }
    async updatePhoto(photoId, userId, data) {
        const photo = await prisma.photo.findUnique({
            where: { id: photoId },
            include: {
                project: {
                    include: {
                        portfolio: {
                            select: { userId: true },
                        },
                    },
                },
            },
        });
        if (!photo) {
            throw new AppError('Photo not found', 404);
        }
        if (photo.project.portfolio.userId !== userId) {
            throw new AppError('Unauthorized to update this photo', 403);
        }
        const updated = await prisma.photo.update({
            where: { id: photoId },
            data,
        });
        return updated;
    }
    async deletePhoto(photoId, userId) {
        const photo = await prisma.photo.findUnique({
            where: { id: photoId },
            include: {
                project: {
                    include: {
                        portfolio: {
                            select: { userId: true },
                        },
                    },
                },
            },
        });
        if (!photo) {
            throw new AppError('Photo not found', 404);
        }
        if (photo.project.portfolio.userId !== userId) {
            throw new AppError('Unauthorized to delete this photo', 403);
        }
        await prisma.photo.delete({
            where: { id: photoId },
        });
        return { message: 'Photo deleted successfully' };
    }
}
//# sourceMappingURL=photo.service.js.map