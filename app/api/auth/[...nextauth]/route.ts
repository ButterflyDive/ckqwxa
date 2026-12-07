// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import NextAuth from "next-auth";
import { authOptions } from "@/lib/auth";

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
