import { PhotoService } from "../services/photo.service.js";
const photoService = new PhotoService();
export class PhotoController {
    async add(req, res, next) {
        try {
            const { projectId, imageUrl, caption } = req.body;
            if (!projectId || !imageUrl) {
                return res.status(400).json({
                    status: "error",
                    message: "ProjectId and imageUrl are required",
                });
            }
            const photo = await photoService.addPhoto(req.user.id, {
                projectId,
                imageUrl,
                caption,
            });
            res.status(201).json({ status: "success", data: photo });
        }
        catch (error) {
            next(error);
        }
    }
    async addMultiple(req, res, next) {
        try {
            const { projectId, photos } = req.body;
            if (!projectId || !photos || !Array.isArray(photos)) {
                return res.status(400).json({
                    status: "error",
                    message: "ProjectId and photos array are required",
                });
            }
            const result = await photoService.addMultiplePhotos(req.user.id, projectId, photos);
            res.status(201).json({ status: "success", data: result });
        }
        catch (error) {
            next(error);
        }
    }
    async getByProject(req, res, next) {
        try {
            const { projectId } = req.params;
            if (!projectId) {
                return res
                    .status(400)
                    .json({ status: "error", message: "Project ID is required" });
            }
            const photos = await photoService.getPhotosByProject(projectId, req.user.id);
            res.json({ status: "success", data: photos });
        }
        catch (error) {
            next(error);
        }
    }
    async update(req, res, next) {
        try {
            const { id } = req.params;
            if (!id) {
                return res
                    .status(400)
                    .json({ status: "error", message: "Project ID is required" });
            }
            const { imageUrl, caption } = req.body;
            const photo = await photoService.updatePhoto(id, req.user.id, {
                imageUrl,
                caption,
            });
            res.json({ status: "success", data: photo });
        }
        catch (error) {
            next(error);
        }
    }
    async delete(req, res, next) {
        try {
            const { id } = req.params;
            if (!id) {
                return res
                    .status(400)
                    .json({ status: "error", message: "Project ID is required" });
            }
            const result = await photoService.deletePhoto(id, req.user.id);
            res.json({ status: "success", data: result });
        }
        catch (error) {
            next(error);
        }
    }
}
//# sourceMappingURL=photo.controller.js.map