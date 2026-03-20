import { NextResponse } from "next/server";
import prisma from "../../../../../lib/prisma";

export async function GET(_, { params }) {
  const { id } = await params;
  const user = await prisma.user.findUnique({
    where: {
      //id: number(id) or id:parseInt(id)
      id: +id,
    },
  });
  return NextResponse.json({
    status: 200,
    message: `Get user id : ${id} successful`,
    payload: user,
  });
}
export async function DELETE(_, { params }) {
  const { id } = await params;
  await prisma.user.delete({
    where: {
      id: +id,
    },
  });
  return NextResponse.json({
    status: 200,
    message: `User id : ${id} deleted successful`,
  });
}

export async function PUT(request, { params }) {
  const { name, email } = await request.json();
  const { id } = await params;
  const updateUser = await prisma.user.update({
    data: { name, email },
    where: {
      id: +id,
    },
  });
   return NextResponse.json({
    status: 200,
    message: ` Update user : ${id} successful`,
    payload: updateUser,
  });
}
