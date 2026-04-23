import { NextRequest, NextResponse } from "next/server";
import Razorpay from "razorpay";

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_API_KEY!,
  key_secret: process.env.RAZORPAY_SECRET_KEY!,
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.text();
    if (!body) {
      return NextResponse.json({ error: "Empty request body" }, { status: 400 });
    }

    const { amount } = JSON.parse(body);

    const order = await razorpay.orders.create({
      amount: amount ,
      currency: "INR",
      receipt: `receipt_${Date.now()}`,
    });

    return NextResponse.json(order, { status: 200 });

  } catch (error: any) {
    console.error("Razorpay full error:", JSON.stringify(error, null, 2));
    return NextResponse.json(
      { error: error?.error?.description ?? error?.message  },
      { status: 500 }
    );
  }
}