import { NextResponse } from "next/server";
import { getProducts, getStripe } from "@/lib/stripe";

const MAX_QUANTITY = 10;
const MAX_LINE_ITEMS = 50;

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const lineItems = Array.isArray(body?.lineItems) ? body.lineItems : [];
  const wellFormed = lineItems.every(
    (item) =>
      typeof item?.price === "string" &&
      Number.isInteger(item.quantity) &&
      item.quantity >= 1
  );

  if (lineItems.length === 0 || lineItems.length > MAX_LINE_ITEMS || !wellFormed) {
    return NextResponse.json({ error: "No valid line items" }, { status: 400 });
  }

  const stripe = getStripe();
  if (!stripe) {
    return NextResponse.json({ error: "Stripe is not configured" }, { status: 500 });
  }

  // Only prices the storefront lists can be bought. A saved cart may hold a
  // price that has since been archived; the client drops those and retries.
  const { products, error } = await getProducts();
  if (error) {
    return NextResponse.json({ error: "Catalog unavailable" }, { status: 503 });
  }
  const catalog = new Set(products.map((product) => product.id));
  const unavailable = lineItems
    .filter((item) => !catalog.has(item.price))
    .map((item) => item.price);

  if (unavailable.length > 0) {
    return NextResponse.json(
      { error: "Some items are no longer sold", unavailable },
      { status: 409 }
    );
  }

  const origin = new URL(request.url).origin;

  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: lineItems.map((item) => ({
        price: item.price,
        quantity: Math.min(item.quantity, MAX_QUANTITY),
      })),
      success_url: `${origin}/success?session_id={CHECKOUT_SESSION_ID}`,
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
