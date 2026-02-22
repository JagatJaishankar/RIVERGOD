import { NextRequest, NextResponse } from "next/server";

export async function POST(req) {
  const { email } = await req.json();

  if (!email) {
    return NextResponse.json({ error: "Email is required" }, { status: 400 });
  }

  const response = await fetch(
    `https://a.klaviyo.com/api/profile-subscription-bulk-create-jobs/`,
    {
      method: "POST",
      headers: {
        accept: "application/json",
        revision: "2023-12-15",
        "content-type": "application/json",
        Authorization: `Klaviyo-API-Key ${process.env.KLAVIYO_PRIVATE_KEY}`,
      },
      body: JSON.stringify({
        data: {
          type: "profile-subscription-bulk-create-job",
          attributes: {
            profiles: {
              data: [
                {
                  type: "profile",
                  attributes: {
                    email,
                    subscriptions: {
                      email: {
                        marketing: {
                          consent: "SUBSCRIBED",
                        },
                      },
                    },
                  },
                },
              ],
            },
          },
          relationships: {
            list: {
              data: {
                type: "list",
                id: process.env.KLAVIYO_LIST_ID,
              },
            },
          },
        },
      }),
    },
  );

  if (!response.ok) {
    const errorBody = await response.json();
    console.log("Klaviyo error:", JSON.stringify(errorBody, null, 2));
    return NextResponse.json({ error: "Subscription failed" }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
