import { authMiddleware } from "./src/middleware/auth";

export const middleware = authMiddleware;
export const config = { matcher: ["/dashboard/:path*"] };
