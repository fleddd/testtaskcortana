import prisma from "@/lib/prisma/prisma";
import { verifyJwtToken } from "@/utils";
import { NextRequest, NextResponse } from "next/server";
export const runtime = 'nodejs';
export async function GET(
    req: NextRequest,
) {
    const token = req.cookies.get('accessToken')?.value;
    if (!token) return NextResponse.json({ message: "Couldn't get token." }, { status: 401 });

    const { payload } = await verifyJwtToken(token);
    if (!payload) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });


    const user = await prisma.user.findFirst({
        where: { id: payload.id },
        omit: {
            password: true
        }
    });

    return NextResponse.json(user);
}
