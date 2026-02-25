import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const type = searchParams.get('type');

  const whereClause = type
    ? { category: type }
    : {}; 

  const works = await prisma.work.findMany({
    where: {
      AND: [
        {size: 'L'},
        whereClause
      ]
    },
    orderBy: {
      priority: 'desc'
    }
  });
  
  const smallWorks = await prisma.work.findMany({
    where: {
      AND: [
        whereClause,
        {NOT: {size: 'L'}},
      ]
      
    },
    orderBy: {
      priority: 'desc'
    }
  });

  return NextResponse.json({
    large: works,
    small: smallWorks,
  });
}
