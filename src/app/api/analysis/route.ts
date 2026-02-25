import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";

// GET - Menu Engineering Matrix analysis
export async function GET(req: NextRequest) {
  const restaurantId = req.nextUrl.searchParams.get("restaurant_id");
  if (!restaurantId) return NextResponse.json({ error: "restaurant_id required" }, { status: 400 });

  // Get restaurant settings
  const { data: restaurant } = await supabaseAdmin
    .from("restaurants")
    .select("*")
    .eq("id", restaurantId)
    .single();

  // Get all active menu items with recipes
  const { data: items, error } = await supabaseAdmin
    .from("menu_items")
    .select("*, recipe_lines(*, ingredient:ingredients(*))")
    .eq("restaurant_id", restaurantId)
    .eq("is_active", true);

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  if (!items || items.length === 0) return NextResponse.json({ matrix: [], summary: {} });

  // Calculate metrics for each item
  const analyzed = items.map((item: any) => {
    const foodCost = (item.recipe_lines || []).reduce((sum: number, line: any) => {
      if (!line.ingredient) return sum;
      return sum + line.quantity * line.ingredient.cost_per_unit;
    }, 0);
    const profit = item.menu_price - foodCost;
    const foodCostPct = item.menu_price > 0 ? (foodCost / item.menu_price) * 100 : 0;
    const weeklyProfit = item.avg_weekly_sold * profit;
    return {
      id: item.id,
      name: item.name,
      category: item.category,
      menuPrice: item.menu_price,
      foodCost: Math.round(foodCost * 100) / 100,
      foodCostPct: Math.round(foodCostPct * 10) / 10,
      profit: Math.round(profit * 100) / 100,
      avgWeeklySold: item.avg_weekly_sold,
      weeklyProfit: Math.round(weeklyProfit * 100) / 100,
      weeklyRevenue: item.avg_weekly_sold * item.menu_price,
    };
  });

  // Calculate averages for the matrix
  const avgProfit = analyzed.reduce((s: number, i: any) => s + i.profit, 0) / analyzed.length;
  const avgPopularity = analyzed.reduce((s: number, i: any) => s + i.avgWeeklySold, 0) / analyzed.length;

  // Classify into BCG-style menu engineering matrix
  const matrix = analyzed.map((item: any) => {
    const highProfit = item.profit >= avgProfit;
    const highPopularity = item.avgWeeklySold >= avgPopularity;

    let classification: string;
    let emoji: string;
    let action: string;

    if (highProfit && highPopularity) {
      classification = "Star";
      emoji = "⭐";
      action = "Promote heavily. Keep recipe consistent. Consider slight price increase.";
    } else if (highProfit && !highPopularity) {
      classification = "Puzzle";
      emoji = "🧩";
      action = "Great margins but underselling. Reposition on menu, train staff to upsell, rename/rebrand.";
    } else if (!highProfit && highPopularity) {
      classification = "Plowhorse";
      emoji = "🐴";
      action = "Popular but low margin. Reduce portion slightly, find cheaper ingredients, or raise price 5-10%.";
    } else {
      classification = "Dog";
      emoji = "🐕";
      action = "Low profit, low sales. Consider removing, or completely reimagine the dish.";
    }

    return { ...item, classification, emoji, action };
  });

  // Summary stats
  const totalWeeklyRevenue = analyzed.reduce((s: number, i: any) => s + i.weeklyRevenue, 0);
  const totalWeeklyProfit = analyzed.reduce((s: number, i: any) => s + i.weeklyProfit, 0);
  const totalWeeklyCost = analyzed.reduce((s: number, i: any) => s + i.foodCost * i.avgWeeklySold, 0);
  const overallFoodCostPct = totalWeeklyRevenue > 0 ? (totalWeeklyCost / totalWeeklyRevenue) * 100 : 0;
  const targetPct = restaurant?.target_food_cost_pct || 30;

  const stars = matrix.filter((i: any) => i.classification === "Star").length;
  const puzzles = matrix.filter((i: any) => i.classification === "Puzzle").length;
  const plowhorses = matrix.filter((i: any) => i.classification === "Plowhorse").length;
  const dogs = matrix.filter((i: any) => i.classification === "Dog").length;

  // Items over target food cost
  const overTarget = analyzed.filter((i: any) => i.foodCostPct > targetPct);

  // Top profit opportunities (puzzles with highest profit)
  const opportunities = matrix
    .filter((i: any) => i.classification === "Puzzle")
    .sort((a: any, b: any) => b.profit - a.profit)
    .slice(0, 5);

  // Items to consider cutting (dogs with lowest weekly profit)
  const cutCandidates = matrix
    .filter((i: any) => i.classification === "Dog")
    .sort((a: any, b: any) => a.weeklyProfit - b.weeklyProfit)
    .slice(0, 5);

  return NextResponse.json({
    matrix,
    summary: {
      totalItems: analyzed.length,
      totalWeeklyRevenue: Math.round(totalWeeklyRevenue * 100) / 100,
      totalWeeklyProfit: Math.round(totalWeeklyProfit * 100) / 100,
      overallFoodCostPct: Math.round(overallFoodCostPct * 10) / 10,
      targetFoodCostPct: targetPct,
      avgProfitPerItem: Math.round(avgProfit * 100) / 100,
      avgPopularity: Math.round(avgPopularity),
      distribution: { stars, puzzles, plowhorses, dogs },
      overTargetItems: overTarget.length,
      opportunities,
      cutCandidates,
    },
  });
}
