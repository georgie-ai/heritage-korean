import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const VALID_AGES = ["4-6", "7-9", "10-12", "13+"];
const VALID_LEVELS = ["understands_spoken", "some_reading", "complete_beginner"];
const VALID_LANGS = ["en", "ko"];

function getSupabase() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  return createClient(url, key);
}

export async function POST(req: NextRequest) {
  let body: unknown;

  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  if (typeof body !== "object" || body === null) {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const {
    email,
    child_age,
    korean_level,
    country,
    language,
  } = body as Record<string, unknown>;

  // Field validation
  if (typeof email !== "string" || !EMAIL_RE.test(email)) {
    return NextResponse.json(
      { error: "Invalid email address" },
      { status: 422 }
    );
  }

  if (typeof child_age !== "string" || !VALID_AGES.includes(child_age)) {
    return NextResponse.json(
      { error: "Invalid child_age value" },
      { status: 422 }
    );
  }

  if (
    typeof korean_level !== "string" ||
    !VALID_LEVELS.includes(korean_level)
  ) {
    return NextResponse.json(
      { error: "Invalid korean_level value" },
      { status: 422 }
    );
  }

  if (typeof country !== "string" || country.length < 2 || country.length > 3) {
    return NextResponse.json({ error: "Invalid country" }, { status: 422 });
  }

  const lang =
    typeof language === "string" && VALID_LANGS.includes(language)
      ? language
      : "en";

  const normalizedEmail = email.trim().toLowerCase();

  const supabase = getSupabase();

  if (!supabase) {
    return NextResponse.json(
      { error: "Waitlist service not configured" },
      { status: 503 }
    );
  }

  const { error } = await supabase.from("waitlist").insert({
    email: normalizedEmail,
    child_age,
    korean_level,
    country,
    language: lang,
  });

  if (error) {
    if (error.code === "23505") {
      return NextResponse.json(
        { error: "Email already on waitlist" },
        { status: 409 }
      );
    }
    console.error("Supabase insert error:", error);
    return NextResponse.json({ error: "Failed to save entry" }, { status: 500 });
  }

  return NextResponse.json({ ok: true }, { status: 201 });
}
