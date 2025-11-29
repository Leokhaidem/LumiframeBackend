import prisma from '../prisma/client.js';
import { AppError } from '../middleware/error.middleware.js';
import type{ Template } from "../generated/prisma/index.js";

export class TemplateService {
  async getAllTemplates(userPlan?: string): Promise<(Template & { isAccessible: boolean })[]> {
    const templates = await prisma.template.findMany({
      orderBy: [
        { isPremium: 'asc' },
        { createdAt: 'desc' },
      ],
    });

    // Mark templates as accessible based on user plan
    return templates.map(template => ({
      ...template,
      isAccessible: !template.isPremium || userPlan === 'PRO',
    }));
  }

  async getTemplateById(templateId: string) {
    const template = await prisma.template.findUnique({
      where: { id: templateId },
      include: {
        portfolios: {
          take: 5,
          orderBy: {
            createdAt: 'desc',
          },
          select: {
            id: true,
            title: true,
          },
        },
      },
    });

    if (!template) {
      throw new AppError('Template not found', 404);
    }

    return template;
  }

  async getFreeTemplates() {
    const templates = await prisma.template.findMany({
      where: { isPremium: false },
      orderBy: {
        createdAt: 'desc',
      },
    });

    return templates;
  }

  async getPremiumTemplates() {
    const templates = await prisma.template.findMany({
      where: { isPremium: true },
      orderBy: {
        createdAt: 'desc',
      },
    });

    return templates;
  }

  async createTemplate(data: {
    name: string;
    thumbnail: string;
    description: string;
    isPremium?: boolean;
  }) {
    const template = await prisma.template.create({
      data: {
        name: data.name,
        thumbnail: data.thumbnail,
        description: data.description,
        isPremium: data.isPremium || false,
      },
    });

    return template;
  }

  async updateTemplate(
    templateId: string,
    data: {
      name?: string;
      thumbnail?: string;
      description?: string;
      isPremium?: boolean;
    }
  ) {
    const template = await prisma.template.findUnique({
      where: { id: templateId },
    });

    if (!template) {
      throw new AppError('Template not found', 404);
    }

    const updated = await prisma.template.update({
      where: { id: templateId },
      data,
    });

    return updated;
  }

  async deleteTemplate(templateId: string) {
    const template = await prisma.template.findUnique({
      where: { id: templateId },
      include: {
        portfolios: true,
      },
    });

    if (!template) {
      throw new AppError('Template not found', 404);
    }

    if (template.portfolios.length > 0) {
      throw new AppError(
        'Cannot delete template that is in use by portfolios',
        400
      );
    }

    await prisma.template.delete({
      where: { id: templateId },
    });

    return { message: 'Template deleted successfully' };
  }
}