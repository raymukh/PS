import { createClient } from '@base44/sdk';
// import { getAccessToken } from '@base44/sdk/utils/auth-utils';

// Create a client with authentication required
export const base44 = createClient({
  appId: "69124a04cd9bb33794ad8809", 
  requiresAuth: true // Ensure authentication is required for all operations
});
