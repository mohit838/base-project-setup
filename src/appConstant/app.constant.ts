export const AppConstant = {
  // App
  NAME: "Inventory Backend API",
  VERSION: "1.0.0",

  // HTTP Status Messages
  SUCCESS: "Request completed successfully",
  CREATED: "Resource created successfully",
  BAD_REQUEST: "Information provided is invalid",
  UNAUTHORIZED: "You are not authorized to access this resource",
  FORBIDDEN: "Access to this resource is forbidden",
  NOT_FOUND: "Resource not found",
  SERVER_ERROR: "An internal server error occurred",

  // Pagination Defaults
  PAGINATION: {
    PAGE: 1,
    LIMIT: 10,
    SORT_BY: "createdAt",
    SORT_ORDER: "desc"
  },

  // Business Logic Messages
  INVITE_EXPIRED: "Invitation link has expired (24h)",
  ALREADY_EXISTS: "Resource already exists",
  INVALID_CREDENTIALS: "Email or password is incorrect"
};
