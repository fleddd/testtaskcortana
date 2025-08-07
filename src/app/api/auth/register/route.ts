import prisma from "@/lib/prisma/prisma";
import { hashPassword } from "@/utils";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
    try {
        const { email, password, name } = await req.json();

        if (!email || !password || !name) {
            return new NextResponse(
                JSON.stringify({ message: "Email, password and user name are required" }),
                { status: 400 }
            );
        }

        const user = await prisma.user.findUnique({
            where: { email },
        });

        if (user) {
            return new NextResponse(
                JSON.stringify({ message: "This email is already registered." }),
                { status: 400 }
            );
        }

        await prisma.user.create({
            data: { email, password: await hashPassword(password), name },
        });

        return new NextResponse(
            JSON.stringify({ message: "Email was successfully registered." }),
            { status: 200 }
        );
    }
    catch (error) {
        return new NextResponse(
            JSON.stringify({ message: "Internal Server Error" }),
            { status: 500 }
        );
    }
}
