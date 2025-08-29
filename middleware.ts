import { auth } from "@/lib/auth"
 
export default auth((req) => {
  // req.auth contains the session object
  if (!req.auth && req.nextUrl.pathname !== "/login") {
    return Response.redirect(new URL("/login", req.url))
  }
})

export const config = {
  // Protected routes - add more as needed
  matcher: ["/dashboard/:path*", "/profile/:path*", "/admin/:path*"]
}
