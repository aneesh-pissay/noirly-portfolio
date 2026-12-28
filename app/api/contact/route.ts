import { NextResponse } from "next/server";
import { submitContact } from "@/app/actions/contact";
import { INITIAL_CONTACT_STATE } from "@/lib/contact/form";

/** The contact form's endpoint (the kit's form recipe posts here with fetch: data-endpoint="/api/contact").
 *  It runs the same validation, honeypot, timing trap, rate limit and mailer as the server action. */
export async function POST(request: Request) {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json({ status: "error", message: "The form could not be read." }, { status: 400 });
  }
  const result = await submitContact(INITIAL_CONTACT_STATE, form);
  if (result.status === "success") return NextResponse.json({ status: "success" });
  const status = result.fieldErrors ? 400 : result.message?.startsWith("You've sent") ? 429 : 500;
  return NextResponse.json({ status: "error", message: result.message, fieldErrors: result.fieldErrors }, { status });
}
