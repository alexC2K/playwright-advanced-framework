import { UserRoles } from './user-roles.enum';

/**
 * Interface representing the structure of session data to be stored.
 */
export interface ISessionData {
  /**
   * The unique identifier for the user.
   */
  userId: string;

  /**
   * The last visited page URL of the user.
   */
  lastVisitedPage: string;

  /**
   * The role of the user within the application.
   */
  role: UserRoles;

  /**
   * When was the last renew of session.
   */
  lastRenewed: number;

  /**
   * Bearer token of the user.
   */
  token: string;
}
