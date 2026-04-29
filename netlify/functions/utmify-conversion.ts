import type { Handler } from "@netlify/functions";

const handler: Handler = async (event) => {
  const corsHeaders = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
  };

  if (event.httpMethod === "OPTIONS") {
    return { statusCode: 200, headers: corsHeaders, body: "" };
  }

  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      headers: corsHeaders,
      body: JSON.stringify({ error: "Method not allowed" }),
    };
  }

  const UTMIFY_API_TOKEN = process.env.UTMIFY_API_TOKEN;
  if (!UTMIFY_API_TOKEN) {
    return {
      statusCode: 500,
      headers: corsHeaders,
      body: JSON.stringify({ error: "UTMIFY_API_TOKEN not configured" }),
    };
  }

  try {
    const data = JSON.parse(event.body || "{}");

    const now = new Date();
    const createdAt = data.createdAt || now.toISOString().replace("T", " ").substring(0, 19);

    const payload: Record<string, unknown> = {
      orderId: data.orderId,
      platform: "MeuCheckout",
      paymentMethod: "pix",
      status: data.status || "waiting_payment",
      createdAt,
      approvedDate: data.approvedDate || null,
      refundedAt: null,
      customer: {
        name: data.customer?.name || "",
        email: data.customer?.email || "",
        phone: data.customer?.phone || null,
        document: data.customer?.document || null,
        country: "BR",
      },
      products: data.products || [],
      trackingParameters: {
        src: data.trackingParameters?.src || null,
        sck: data.trackingParameters?.sck || null,
        utm_source: data.trackingParameters?.utm_source || null,
        utm_campaign: data.trackingParameters?.utm_campaign || null,
        utm_medium: data.trackingParameters?.utm_medium || null,
        utm_content: data.trackingParameters?.utm_content || null,
        utm_term: data.trackingParameters?.utm_term || null,
      },
      commission: {
        totalPriceInCents: data.commission?.totalPriceInCents || 0,
        gatewayFeeInCents: data.commission?.gatewayFeeInCents || 0,
        userCommissionInCents: data.commission?.userCommissionInCents || 0,
      },
      isTest: false,
    };

    // Add xcod if present
    if (data.xcod) {
      (payload.trackingParameters as Record<string, unknown>).xcod = data.xcod;
    }

    const response = await fetch("https://api.utmify.com.br/api-credentials/orders", {
      method: "POST",
      headers: {
        "x-api-token": UTMIFY_API_TOKEN,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const result = await response.json();

    return {
      statusCode: response.status,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      body: JSON.stringify(result),
    };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return {
      statusCode: 500,
      headers: corsHeaders,
      body: JSON.stringify({ error: message }),
    };
  }
};

export { handler };
