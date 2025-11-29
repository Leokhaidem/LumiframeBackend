// import { auth } from '../lib/auth.js';
// import type{ AuthenticatedRequest } from '../middleware/auth.middleware.js';
export {};
// export class AuthService {
//   static async signUp(email: string, password: string, name: string, bio?: string) {
//     try {
//       const result = await auth.api.signUpEmail({
//         body: {
//           email,
//           password,
//           name,
//           bio,
//         },
//       });
//       return {
//         success: true,
//         data: result,
//       };
//     } catch (error: any) {
//       return {
//         success: false,
//         message: error.message || 'Sign up failed',
//       };
//     }
//   }
//   static async signIn(email: string, password: string) {
//     try {
//       const result = await auth.api.signInEmail({
//         body: {
//           email,
//           password,
//         },
//       });
//       return {
//         success: true,
//         data: result,
//       };
//     } catch (error: any) {
//       return {
//         success: false,
//         message: error.message || 'Sign in failed',
//       };
//     }
//   }
//   static async signOut(req: AuthenticatedRequest) {
//     try {
//       const result = await auth.api.signOut({
//         headers: req.headers as any,
//       });
//       return {
//         success: true,
//         data: result,
//       };
//     } catch (error: any) {
//       return {
//         success: false,
//         message: error.message || 'Sign out failed',
//       };
//     }
//   }
//   static async getSession(req: AuthenticatedRequest) {
//     try {
//       const session = await auth.api.getSession({
//         headers: req.headers as any,
//       });
//       return {
//         success: true,
//         data: session,
//       };
//     } catch (error: any) {
//       return {
//         success: false,
//         message: error.message || 'Failed to get session',
//       };
//     }
//   }
//   static async updateProfile(req: AuthenticatedRequest, updates: {
//     name?: string;
//     bio?: string;
//     image?: string;
//   }) {
//     try {
//       const result = await auth.api.updateUser({
//         headers: req.headers as any,
//         body: updates,
//       });
//       return {
//         success: true,
//         data: result,
//       };
//     } catch (error: any) {
//       return {
//         success: false,
//         message: error.message || 'Profile update failed',
//       };
//     }
//   }
//   static async changePassword(req: AuthenticatedRequest, currentPassword: string, newPassword: string) {
//     try {
//       const result = await auth.api.changePassword({
//         headers: req.headers as any,
//         body: {
//           currentPassword,
//           newPassword,
//         },
//       });
//       return {
//         success: true,
//         data: result,
//       };
//     } catch (error: any) {
//       return {
//         success: false,
//         message: error.message || 'Password change failed',
//       };
//     }
//   }
// }
//# sourceMappingURL=auth.service.js.map