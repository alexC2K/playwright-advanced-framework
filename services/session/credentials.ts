import { UserRoles } from '@/services/session/user-roles.enum';

/**
 * Interface representing the credentials required for a role.
 */
interface RoleCredentials {
  email: string;
  password: string;
}

/**
 * An object containing credentials for different user roles.
 * The credentials are fetched from environment variables.
 */
export const credentials: Record<UserRoles, RoleCredentials> = {
  User: {
    email: process.env.USER_EMAIL || '',
    password: process.env.USER_PASSWORD || '',
  },
  Admin: {
    email: process.env.ADMIN_EMAIL || '',
    password: process.env.ADMIN_PASSWORD || '',
  },
};
