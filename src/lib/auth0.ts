// creating a client for auth0 on the server side

import { Auth0Client } from "@auth0/nextjs-auth0/server";

export const auth0 = new Auth0Client();