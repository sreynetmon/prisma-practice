import { NextResponse } from "next/server";
import prisma from "../../../../lib/prisma";

export async function GET() {
  const userData = await prisma.user.findMany();
  return NextResponse.json({
    status: 200,
    message: "Get all users successful",
    payload: userData,
  });
}

export async function POST (request){
    const {name,email} = await request.json();
    const addUser = await prisma.user.create({
        data:{
            name,
            email,
        },
    });
    return NextResponse.json({
        status: 201,
        message: "Add new user successful",
        payload: addUser,
    })
}

//json have 2 behavior:
//->convert from javascript object -> json (serialization): client -> server
//->convert from json -> javascript object (deserialization) : server -> client
