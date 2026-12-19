
import { NextRequest, NextResponse } from "next/server";

export default function proxy(request: NextRequest) {
  const username = process.env.DEMO_LOGIN_ID;
  const password = process.env.DEMO_LOGIN_PASSWORD;

  if (!username || !password) {
    return new NextResponse("Demo login is not configured.", {
      status: 500,
    });
  }

  const authHeader = request.headers.get("authorization");
  const expectedAuth = `Basic ${btoa(`${username}:${password}`)}`;

  if (authHeader !== expectedAuth) {
    return new NextResponse("Login required", {
      status: 401,
      headers: {
        "WWW-Authenticate": 'Basic realm="Canvas AI Demo"',
      },
    });
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
