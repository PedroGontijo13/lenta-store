import { NextResponse } from "next/server";
import { getStripe } from "@/lib/stripe";

const MAX_QUANTITY = 10;

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const lineItems = Array.isArray(body?.lineItems) ? body.lineItems : [];
  const valid = lineItems
    .filter(
      (item) =>
        typeof item?.price === "string" &&
        item.price.startsWith("price_") &&
        Number.isInteger(item.quantity) &&
        item.quantity >= 1
    )
    .map((item) => ({
      price: item.price,
      quantity: Math.min(item.quantity, MAX_QUANTITY),
    }));

  if (valid.length === 0 || valid.length !== lineItems.length) {
    return NextResponse.json({ error: "No valid line items" }, { status: 400 });
  }

  const stripe = getStripe();
  if (!stripe) {
    return NextResponse.json({ error: "Stripe is not configured" }, { status: 500 });
  }

  const origin = new URL(request.url).origin;

  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: valid,
      success_url: `${origin}/success`,
      cancel_url: `${origin}/cancel`,
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error("Stripe checkout session failed:", error);
    return NextResponse.json(
      { error: "Failed to create Stripe checkout session" },
      { status: 500 }
    );
  }
}
