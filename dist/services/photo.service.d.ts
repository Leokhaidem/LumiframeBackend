export declare class PhotoService {
    addPhoto(userId: string, data: {
        projectId: string;
        imageUrl: string;
        caption?: string;
    }): Promise<{
        id: string;
        createdAt: Date;
        projectId: string;
        imageUrl: string;
        caption: string | null;
    }>;
    addMultiplePhotos(userId: string, projectId: string, photos: Array<{
        imageUrl: string;
        caption?: string;
    }>): Promise<import("@prisma/index.js").Prisma.BatchPayload>;
    getPhotosByProject(projectId: string, userId: string): Promise<{
        id: string;
        createdAt: Date;
        projectId: string;
        imageUrl: string;
        caption: string | null;
    }[]>;
    updatePhoto(photoId: string, userId: string, data: {
        imageUrl?: string;
        caption?: string;
    }): Promise<{
        id: string;
        createdAt: Date;
        projectId: string;
        imageUrl: string;
        caption: string | null;
    }>;
    deletePhoto(photoId: string, userId: string): Promise<{
        message: string;
    }>;
}
//# sourceMappingURL=photo.service.d.ts.map