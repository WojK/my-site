import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  const { name, email, message } = await req.json();

  try {
    resend.emails.send({
      from: "portfolio@wojciech-kudelko.com",
      to: "wojtekkudeko@gmail.com",
      subject: `Message from ${name}`,
      text: `
      Name: ${name},
      Email: ${email},
      Message: ${message}`,
    });

    return Response.json({ success: true });
  } catch (error) {
    return Response.json({ error });
  }
}
