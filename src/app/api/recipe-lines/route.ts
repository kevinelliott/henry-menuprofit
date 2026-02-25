import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";

export async function POST(req: NextRequest) {
  try {
    const { menu_item_id, ingredient_id, quantity, unit } = await req.json();
    if (!menu_item_id || !ingredient_id || !quantity || !unit)
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });

    const { data, error } = await supabaseAdmin
      .from("recipe_lines")
      .insert({ menu_item_id, ingredient_id, quantity, unit })
      .select("*, ingredient:ingredients(*)")
      .single();

    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json(data, { status: 201 });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const id = req.nextUrl.searchParams.get("id");
  if (!id) return NextResponse.json({ error: "id required" }, { status: 400 });

  const { error } = await supabaseAdmin.from("recipe_lines").delete().eq("id", id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}
