import { NextResponse } from "next/server";

type ContactPayload = {
  name?: string;
  email?: string;
  phone?: string;
  service?: string;
  message?: string;
};

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const recipientEmail = "digitalbhanu12@gmail.com";

export async function POST(request: Request) {
  let body: ContactPayload;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const name = body.name?.trim();
  const email = body.email?.trim();
  const phone = body.phone?.trim();
  const service = body.service?.trim();
  const message = body.message?.trim();

  if (!name || !email || !phone || !service || !message) {
    return NextResponse.json({ error: "Please complete every field." }, { status: 400 });
  }

  if (!emailRegex.test(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }

  if (message.length < 10) {
    return NextResponse.json({ error: "Please add a little more detail to your message." }, { status: 400 });
  }

  try {
    const response = await fetch(`https://formsubmit.co/ajax/${recipientEmail}`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        email,
        phone,
        service,
        message,
        _replyto: email,
        _subject: `New consultation request for ${service}`,
        _template: "table",
        _captcha: "false",
      }),
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: "The form could not be submitted right now. Please email digitalbhanu12@gmail.com directly." },
        { status: 502 },
      );
    }

    return NextResponse.json({
      message:
        "Thank you. Your consultation request has been submitted. Please check the inbox once to activate FormSubmit if this is the first submission.",
    });
  } catch {
    return NextResponse.json(
      { error: "The form could not be submitted right now. Please email digitalbhanu12@gmail.com directly." },
      { status: 502 },
    );
  }
}
