// import type{ Request, Response, NextFunction } from 'express';
// import { AuthService } from '../services/auth.service.js';
// import type{ AuthenticatedRequest } from '../middleware/auth.middleware.js';
export {};
// export class AuthController {
//   async signUp(req: Request, res: Response, next: NextFunction) {
//     try {
//       const { email, password, name, bio } = req.body;
//       if (!email || !password || !name) {
//         return res.status(400).json({
//           success: false,
//           message: 'Email, password, and name are required',
//         });
//       }
//       const result = await AuthService.signUp(email, password, name, bio);
//       if (!result.success) {
//         return res.status(400).json(result);
//       }
//       res.status(201).json({
//         success: true,
//         message: 'User created successfully',
//         data: result.data,
//       });
//     } catch (error) {
//       next(error);
//     }
//   }
//   async signIn(req: Request, res: Response, next: NextFunction) {
//     try {
//       const { email, password } = req.body;
//       if (!email || !password) {
//         return res.status(400).json({
//           success: false,
//           message: 'Email and password are required',
//         });
//       }
//       const result = await AuthService.signIn(email, password);
//       if (!result.success) {
//         return res.status(401).json(result);
//       }
//       res.json({
//         success: true,
//         message: 'Sign in successful',
//         data: result.data,
//       });
//     } catch (error) {
//       next(error);
//     }
//   }
//   async signOut(req: AuthenticatedRequest, res: Response, next: NextFunction) {
//     try {
//       const result = await AuthService.signOut(req);
//       if (!result.success) {
//         return res.status(400).json(result);
//       }
//       res.json({
//         success: true,
//         message: 'Sign out successful',
//       });
//     } catch (error) {
//       next(error);
//     }
//   }
//   async getSession(req: AuthenticatedRequest, res: Response, next: NextFunction) {
//     try {
//       const result = await AuthService.getSession(req);
//       if (!result.success) {
//         return res.status(401).json(result);
//       }
//       res.json({
//         success: true,
//         data: result.data,
//       });
//     } catch (error) {
//       next(error);
//     }
//   }
//   async updateProfile(req: AuthenticatedRequest, res: Response, next: NextFunction) {
//     try {
//       const { name, bio, image } = req.body;
//       const result = await AuthService.updateProfile(req, {
//         name,
//         bio,
//         image,
//       });
//       if (!result.success) {
//         return res.status(400).json(result);
//       }
//       res.json({
//         success: true,
//         message: 'Profile updated successfully',
//         data: result.data,
//       });
//     } catch (error) {
//       next(error);
//     }
//   }
//   async changePassword(req: AuthenticatedRequest, res: Response, next: NextFunction) {
//     try {
//       const { currentPassword, newPassword } = req.body;
//       if (!currentPassword || !newPassword) {
//         return res.status(400).json({
//           success: false,
//           message: 'Current password and new password are required',
//         });
//       }
//       const result = await AuthService.changePassword(req, currentPassword, newPassword);
//       if (!result.success) {
//         return res.status(400).json(result);
//       }
//       res.json({
//         success: true,
//         message: 'Password changed successfully',
//       });
//     } catch (error) {
//       next(error);
//     }
//   }
//   async getGoogleAuthUrl(req: Request, res: Response, next: NextFunction) {
//     try {
//       // Better Auth handles OAuth URLs automatically
//       res.json({
//         success: true,
//         message: 'Use /api/auth/sign-in/google for Google OAuth',
//       });
//     } catch (error) {
//       next(error);
//     }
//   }
//   async getGithubAuthUrl(req: Request, res: Response, next: NextFunction) {
//     try {
//       // Better Auth handles OAuth URLs automatically
//       res.json({
//         success: true,
//         message: 'Use /api/auth/sign-in/github for GitHub OAuth',
//       });
//     } catch (error) {
//       next(error);
//     }
//   }
// }
//# sourceMappingURL=auth.controller.js.map