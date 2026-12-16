import { Apierror } from "../utils/ApiError.js";

const sendEmail = async (email, subject, html) => {
  const response = await fetch(
    "https://api.brevo.com/v3/smtp/email",
    {
      method: "POST",
      headers: {
        "api-key": process.env.BREVO_API_KEY,
        "Content-Type": "application/json",
        accept: "application/json",
      },
      body: JSON.stringify({
        sender: {
          name: "ShopSphere",
          email: process.env.BREVO_SENDER_EMAIL,
        },
        to: [{ email }],
        subject: subject,
        htmlContent: html,
      }),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    console.error("Brevo Error:", data);
    throw new Apierror(data.message || "Email sending failed");
  }

  return data;
};

export { sendEmail };