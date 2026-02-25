import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";

// POST - Create or get restaurant account
export async function POST(req: NextRequest) {
  try {
    const { email, name } = await req.json();
    if (!email) return NextResponse.json({ error: "Email required" }, { status: 400 });

    // Check if exists
    const { data: existing } = await supabaseAdmin
      .from("restaurants")
      .select("*")
      .eq("email", email)
      .single();

    if (existing) return NextResponse.json(existing);

    const { data, error } = await supabaseAdmin
      .from("restaurants")
      .insert({ email, name: name || email.split("@")[0] + "'s Restaurant" })
      .select()
      .single();

    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json(data, { status: 201 });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
