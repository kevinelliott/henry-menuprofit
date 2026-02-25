import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";

export async function GET(req: NextRequest) {
  const restaurantId = req.nextUrl.searchParams.get("restaurant_id");
  if (!restaurantId) return NextResponse.json({ error: "restaurant_id required" }, { status: 400 });

  const { data, error } = await supabaseAdmin
    .from("ingredients")
    .select("*")
    .eq("restaurant_id", restaurantId)
    .order("name");

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { restaurant_id, name, unit, cost_per_unit, supplier } = body;
    if (!restaurant_id || !name || !unit || cost_per_unit === undefined)
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });

    const { data, error } = await supabaseAdmin
      .from("ingredients")
      .insert({ restaurant_id, name, unit, cost_per_unit, supplier })
      .select()
      .single();

    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json(data, { status: 201 });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json();
    const { id, ...updates } = body;
    if (!id) return NextResponse.json({ error: "id required" }, { status: 400 });

    // Log price change
    if (updates.cost_per_unit !== undefined) {
      const { data: old } = await supabaseAdmin
        .from("ingredients")
        .select("cost_per_unit")
        .eq("id", id)
        .single();

      if (old) {
        await supabaseAdmin.from("price_history").insert({
          ingredient_id: id,
          old_cost: old.cost_per_unit,
          new_cost: updates.cost_per_unit,
        });
      }
    }

    const { data, error } = await supabaseAdmin
      .from("ingredients")
      .update({ ...updates, last_updated: new Date().toISOString() })
      .eq("id", id)
      .select()
      .single();

    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json(data);
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const id = req.nextUrl.searchParams.get("id");
  if (!id) return NextResponse.json({ error: "id required" }, { status: 400 });

  const { error } = await supabaseAdmin.from("ingredients").delete().eq("id", id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}
