import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

type RouteContext = {
    params: Promise<{ id: string }>
}

// если id кривой, призма падает с ошибкой, поэтому проверяю
async function findCoffee(id: string) {
    if (!/^[a-f\d]{24}$/i.test(id)) return null;
    return prisma.coffee.findUnique({ where: { id } });
}

const notFound = () => NextResponse.json({ error: "Coffee not found" }, { status: 404 });

export async function GET(_request: Request, { params }: RouteContext) {
    const { id } = await params;
    const coffee = await findCoffee(id);
    if (!coffee) return notFound();
    return NextResponse.json(coffee);
}

export async function PATCH(request: Request, { params }: RouteContext) {
    try {
        const { id } = await params;
        const { name, base_price, description } = await request.json();
        if (!name || !base_price) return NextResponse.json({ error: "name and base_price are required" }, { status: 400 });
        if (!(await findCoffee(id))) return notFound();

        const coffee = await prisma.coffee.update({
            where: { id },
            data: { name, base_price: Number(base_price), description }
        });
        return NextResponse.json(coffee);
    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: "Failed to update coffee" }, { status: 500 });
    }
}

export async function DELETE(_request: Request, { params }: RouteContext) {
    try {
        const { id } = await params;
        if (!(await findCoffee(id))) return notFound();
        await prisma.coffee.delete({ where: { id } });
        return NextResponse.json({ message: "Coffee deleted" });
    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: "Failed to delete coffee" }, { status: 500 });
    }
}
