export const config = {
  schedule: "0 9 * * *",
};

export default async function handler() {
  const baseUrl = process.env.URL || process.env.NEXT_PUBLIC_APP_URL || "https://comeback-il.netlify.app";
  const secret = process.env.CRON_SECRET || process.env.ADMIN_SECRET || "";

  try {
    const res = await fetch(`${baseUrl.replace(/\/$/, "")}/api/cron/reengage`, {
      method: "POST",
      headers: {
        "x-cron-secret": secret,
      },
    });
    const text = await res.text();
    console.log("[Netlify Reengage Cron]", res.status, text);
  } catch (err) {
    console.error("[Netlify Reengage Cron Error]", err);
  }
}
