import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";

export async function GET(req: NextRequest) {
  const restaurantId = req.nextUrl.searchParams.get("restaurant_id");
  if (!restaurantId) return NextResponse.json({ error: "restaurant_id required" }, { status: 400 });

  const { data, error } = await supabaseAdmin
    .from("menu_items")
    .select("*, recipe_lines(*, ingredient:ingredients(*))")
    .eq("restaurant_id", restaurantId)
    .order("category")
    .order("name");

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  // Calculate food cost for each item
  const enriched = (data || []).map((item: any) => {
    const foodCost = (item.recipe_lines || []).reduce((sum: number, line: any) => {
      if (!line.ingredient) return sum;
      return sum + line.quantity * line.ingredient.cost_per_unit;
    }, 0);
    const foodCostPct = item.menu_price > 0 ? (foodCost / item.menu_price) * 100 : 0;
    const profit = item.menu_price - foodCost;
    const weeklyRevenue = item.avg_weekly_sold * item.menu_price;
    const weeklyProfit = item.avg_weekly_sold * profit;

    return { ...item, foodCost, foodCostPct, profit, weeklyRevenue, weeklyProfit };
  });

  return NextResponse.json(enriched);
}

export async function POST(req: NextRequest) {
  try {
    const { restaurant_id, name, category, menu_price, avg_weekly_sold } = await req.json();
    if (!restaurant_id || !name || !category || menu_price === undefined)
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });

    const { data, error } = await supabaseAdmin
      .from("menu_items")
      .insert({ restaurant_id, name, category, menu_price, avg_weekly_sold: avg_weekly_sold || 0 })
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
    const { id, ...updates } = await req.json();
    if (!id) return NextResponse.json({ error: "id required" }, { status: 400 });

    const { data, error } = await supabaseAdmin
      .from("menu_items")
      .update(updates)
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

  const { error } = await supabaseAdmin.from("menu_items").delete().eq("id", id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}
