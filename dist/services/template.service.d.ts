import type { Template } from "../generated/prisma/index.js";
export declare class TemplateService {
    getAllTemplates(userPlan?: string): Promise<(Template & {
        isAccessible: boolean;
    })[]>;
    getTemplateById(templateId: string): Promise<{
        portfolios: {
            id: string;
            title: string;
        }[];
    } & {
        name: string;
        id: string;
        createdAt: Date;
        thumbnail: string;
        description: string;
        isPremium: boolean;
    }>;
    getFreeTemplates(): Promise<{
        name: string;
        id: string;
        createdAt: Date;
        thumbnail: string;
        description: string;
        isPremium: boolean;
    }[]>;
    getPremiumTemplates(): Promise<{
        name: string;
        id: string;
        createdAt: Date;
        thumbnail: string;
        description: string;
        isPremium: boolean;
    }[]>;
    createTemplate(data: {
        name: string;
        thumbnail: string;
        description: string;
        isPremium?: boolean;
    }): Promise<{
        name: string;
        id: string;
        createdAt: Date;
        thumbnail: string;
        description: string;
        isPremium: boolean;
    }>;
    updateTemplate(templateId: string, data: {
        name?: string;
        thumbnail?: string;
        description?: string;
        isPremium?: boolean;
    }): Promise<{
        name: string;
        id: string;
        createdAt: Date;
        thumbnail: string;
        description: string;
        isPremium: boolean;
    }>;
    deleteTemplate(templateId: string): Promise<{
        message: string;
    }>;
}
//# sourceMappingURL=template.service.d.ts.map