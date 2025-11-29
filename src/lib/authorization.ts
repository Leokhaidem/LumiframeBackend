import type { AuthenticatedRequest } from '../middleware/auth.middleware.js';
import { AppError } from '../middleware/error.middleware.js';

export const getAuthorizedUserId = (
  req: AuthenticatedRequest,
  requestedUserId?: string
): string => {
  const currentUser = req.user!;
  
  // If no userId is specified, use current user's ID
  if (!requestedUserId) {
    return currentUser.id;
  }
  
  // If requesting their own data, allow it
  if (requestedUserId === currentUser.id) {
    return currentUser.id;
  }
  
  // If user is admin, allow access to any user
  if (currentUser.role === 'ADMIN') {
    return requestedUserId;
  }
  
  // Otherwise, deny access
  throw new AppError('Unauthorized to access this user', 403);
};