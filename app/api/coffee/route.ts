import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
    try {
        const coffee = await prisma.coffee.findMany({ orderBy: { createdAt: "desc" } });
        return NextResponse.json(coffee);
    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: "Failed to fetch coffee" }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const { name, base_price, description } = await request.json();
        if (!name || !base_price) return NextResponse.json({ error: "name and base_price are required" }, { status: 400 });

        const coffee = await prisma.coffee.create({
            data: { name, base_price: Number(base_price), description }
        });
        return NextResponse.json(coffee, { status: 201 });
    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: "Failed to create coffee" }, { status: 500 });
    }
}
