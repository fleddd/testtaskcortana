import prisma from "@/lib/prisma/prisma";
import { generateJwtToken, verifyPassword } from "@/utils";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
    try {
        const { email, password } = await req.json();

        if (!email || !password) {
            return new NextResponse(
                JSON.stringify({ message: "Email and password are required" }),
                { status: 400 }
            );
        }

        const user = await prisma.user.findUnique({
            where: { email },
        });

        if (!user) {
            return new NextResponse(
                JSON.stringify({ message: "Invalid email or password" }),
                { status: 401 }
            );
        }

        const isPasswordValid = await verifyPassword(user.password, password);
        if (!isPasswordValid) {
            return new NextResponse(
                JSON.stringify({ message: "Invalid email or password" }),
                { status: 401 }
            );
        }

        const token = await generateJwtToken(user.id, user.email);

        const response = NextResponse.json({ message: 'Login successful' })
        response.cookies.set({
            name: 'accessToken',
            value: token,
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            path: '/',
            maxAge: 60 * 60 * 8, // 8 hours
        })

        return response;

    }
    catch (error) {
        console.error("Login error:", error);
        return new NextResponse(
            JSON.stringify({ message: "Internal Server Error" }),
            { status: 500 }
        );
    }
}
