import prisma from "@/lib/prisma/prisma";
import { verifyJwtToken } from "@/utils";
import { NextRequest, NextResponse } from "next/server";
export const runtime = 'nodejs';
export async function GET(req: NextRequest) {
    try {
        const token = req.cookies.get("accessToken")?.value;
        if (!token) {
            return NextResponse.json({ message: "Token missing." }, { status: 401 });
        }

        const { payload } = await verifyJwtToken(token);
        if (!payload) {
            return NextResponse.json({ message: "Invalid token." }, { status: 401 });
        }

        const userExisting = await prisma.user.findUnique({
            where: { id: payload.id },
        });

        if (!userExisting) {
            return NextResponse.json({ message: "This user doesn't exist." }, { status: 401 });
        }

        const products = await prisma.product.findMany({
            where: { userId: payload.id },
        });

        return NextResponse.json(products);
    } catch (err) {
        console.error("GET /api/products error:", err);
        return NextResponse.json({ message: "Server error." }, { status: 500 });
    }
}


export async function POST(
    req: NextRequest
) {
    const token = req.cookies.get('accessToken')?.value;
    if (!token) return NextResponse.json({ message: "Couldn't get token." }, { status: 401 });

    const { payload } = await verifyJwtToken(token);
    if (!payload) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

    const { name, price } = await req.json();

    if (!name || !price) {
        return new NextResponse(
            JSON.stringify({ message: "Name and price are required" }),
            { status: 400 }
        );
    }

    const product = await prisma.product.create({
        data: {
            name,
            price,
            user: {
                connect: { id: payload.id }
            }
        },
    });

    return NextResponse.json(product);
}