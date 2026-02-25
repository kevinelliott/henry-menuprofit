"use client";

import { useState, useEffect, useCallback } from "react";

type Restaurant = { id: string; email: string; name: string; target_food_cost_pct: number };
type Ingredient = { id: string; name: string; unit: string; cost_per_unit: number; supplier: string };
type RecipeLine = { id: string; ingredient_id: string; quantity: number; unit: string; ingredient?: Ingredient };
type MenuItem = {
  id: string; name: string; category: string; menu_price: number; avg_weekly_sold: number;
  recipe_lines: RecipeLine[]; foodCost: number; foodCostPct: number; profit: number; weeklyProfit: number;
};
type MatrixItem = MenuItem & { classification: string; emoji: string; action: string; weeklyRevenue: number; avgWeeklySold: number; menuPrice: number };
type Analysis = {
  matrix: MatrixItem[];
  summary: {
    totalItems: number; totalWeeklyRevenue: number; totalWeeklyProfit: number;
    overallFoodCostPct: number; targetFoodCostPct: number; avgProfitPerItem: number;
    avgPopularity: number; distribution: { stars: number; puzzles: number; plowhorses: number; dogs: number };
    overTargetItems: number; opportunities: MatrixItem[]; cutCandidates: MatrixItem[];
  };
};

const CATEGORIES = ["Appetizer", "Entree", "Dessert", "Drink", "Side", "Special"];
const UNITS = ["oz", "lb", "each", "ml", "L", "g", "kg", "cup", "tbsp", "tsp"];

export default function Dashboard() {
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [email, setEmail] = useState("");
  const [restName, setRestName] = useState("");
  const [tab, setTab] = useState<"overview" | "ingredients" | "menu" | "matrix">("overview");
  const [ingredients, setIngredients] = useState<Ingredient[]>([]);
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const [loading, setLoading] = useState(false);

  // Ingredient form
  const [ingName, setIngName] = useState("");
  const [ingUnit, setIngUnit] = useState("oz");
  const [ingCost, setIngCost] = useState("");
  const [ingSupplier, setIngSupplier] = useState("");

  // Menu item form
  const [itemName, setItemName] = useState("");
  const [itemCategory, setItemCategory] = useState("Entree");
  const [itemPrice, setItemPrice] = useState("");
  const [itemSold, setItemSold] = useState("");

  // Recipe editing
  const [editingRecipe, setEditingRecipe] = useState<string | null>(null);
  const [recipeIngId, setRecipeIngId] = useState("");
  const [recipeQty, setRecipeQty] = useState("");
  const [recipeUnit, setRecipeUnit] = useState("oz");

  const fetchAll = useCallback(async (rid: string) => {
    const [ingRes, menuRes, analysisRes] = await Promise.all([
      fetch(`/api/ingredients?restaurant_id=${rid}`),
      fetch(`/api/menu-items?restaurant_id=${rid}`),
      fetch(`/api/analysis?restaurant_id=${rid}`),
    ]);
    setIngredients(await ingRes.json());
    setMenuItems(await menuRes.json());
    setAnalysis(await analysisRes.json());
  }, []);

  const login = async () => {
    if (!email) return;
    setLoading(true);
    const res = await fetch("/api/restaurants", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, name: restName }),
    });
    const data = await res.json();
    setRestaurant(data);
    localStorage.setItem("menuprofit_email", email);
    await fetchAll(data.id);
    setLoading(false);
  };

  useEffect(() => {
    const saved = localStorage.getItem("menuprofit_email");
    if (saved) { setEmail(saved); }
  }, []);

  useEffect(() => {
    if (email && !restaurant) {
      login();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const addIngredient = async () => {
    if (!restaurant || !ingName || !ingCost) return;
    await fetch("/api/ingredients", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ restaurant_id: restaurant.id, name: ingName, unit: ingUnit, cost_per_unit: parseFloat(ingCost), supplier: ingSupplier }),
    });
    setIngName(""); setIngCost(""); setIngSupplier("");
    await fetchAll(restaurant.id);
  };

  const deleteIngredient = async (id: string) => {
    if (!restaurant) return;
    await fetch(`/api/ingredients?id=${id}`, { method: "DELETE" });
    await fetchAll(restaurant.id);
  };

  const addMenuItem = async () => {
    if (!restaurant || !itemName || !itemPrice) return;
    await fetch("/api/menu-items", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ restaurant_id: restaurant.id, name: itemName, category: itemCategory, menu_price: parseFloat(itemPrice), avg_weekly_sold: parseInt(itemSold) || 0 }),
    });
    setItemName(""); setItemPrice(""); setItemSold("");
    await fetchAll(restaurant.id);
  };

  const deleteMenuItem = async (id: string) => {
    if (!restaurant) return;
    await fetch(`/api/menu-items?id=${id}`, { method: "DELETE" });
    await fetchAll(restaurant.id);
  };

  const addRecipeLine = async (menuItemId: string) => {
    if (!recipeIngId || !recipeQty) return;
    await fetch("/api/recipe-lines", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ menu_item_id: menuItemId, ingredient_id: recipeIngId, quantity: parseFloat(recipeQty), unit: recipeUnit }),
    });
    setRecipeIngId(""); setRecipeQty("");
    await fetchAll(restaurant!.id);
  };

  const deleteRecipeLine = async (id: string) => {
    await fetch(`/api/recipe-lines?id=${id}`, { method: "DELETE" });
    await fetchAll(restaurant!.id);
  };

  if (!restaurant) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-amber-50 flex items-center justify-center p-6">
        <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
          <h1 className="text-2xl font-bold mb-2">🍽️ MenuProfit</h1>
          <p className="text-gray-500 mb-6">Enter your email to get started (or sign back in)</p>
          <input className="w-full border rounded-lg px-4 py-2.5 mb-3" placeholder="your@email.com" value={email} onChange={e => setEmail(e.target.value)} onKeyDown={e => e.key === "Enter" && login()} />
          <input className="w-full border rounded-lg px-4 py-2.5 mb-4" placeholder="Restaurant name (optional)" value={restName} onChange={e => setRestName(e.target.value)} />
          <button onClick={login} disabled={loading} className="w-full bg-orange-600 text-white rounded-lg py-2.5 font-semibold hover:bg-orange-700 transition disabled:opacity-50">
            {loading ? "Loading..." : "Get Started →"}
          </button>
        </div>
      </div>
    );
  }

  const s = analysis?.summary;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-xl font-bold">🍽️ MenuProfit</span>
          <span className="text-sm text-gray-500">{restaurant.name}</span>
        </div>
        <button onClick={() => { setRestaurant(null); localStorage.removeItem("menuprofit_email"); }} className="text-sm text-gray-500 hover:text-gray-700">Sign out</button>
      </header>

      {/* Tabs */}
      <nav className="bg-white border-b px-6 flex gap-1">
        {(["overview", "ingredients", "menu", "matrix"] as const).map(t => (
          <button key={t} onClick={() => setTab(t)} className={`px-4 py-3 text-sm font-medium border-b-2 transition ${tab === t ? 'border-orange-600 text-orange-700' : 'border-transparent text-gray-500 hover:text-gray-700'}`}>
            {t === "overview" ? "📊 Overview" : t === "ingredients" ? "🥕 Ingredients" : t === "menu" ? "📋 Menu Items" : "⭐ Matrix"}
          </button>
        ))}
      </nav>

      <div className="max-w-6xl mx-auto p-6">
        {/* Overview Tab */}
        {tab === "overview" && s && (
          <div>
            <h2 className="text-2xl font-bold mb-6">Restaurant Overview</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <StatCard label="Menu Items" value={s.totalItems} />
              <StatCard label="Weekly Revenue" value={`$${s.totalWeeklyRevenue.toLocaleString()}`} />
              <StatCard label="Weekly Profit" value={`$${s.totalWeeklyProfit.toLocaleString()}`} color="green" />
              <StatCard label="Food Cost %" value={`${s.overallFoodCostPct}%`} color={s.overallFoodCostPct > s.targetFoodCostPct ? "red" : "green"} sub={`Target: ${s.targetFoodCostPct}%`} />
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl border p-6">
                <h3 className="font-semibold mb-4">Menu Distribution</h3>
                <div className="space-y-3">
                  <DistBar label="⭐ Stars" count={s.distribution.stars} total={s.totalItems} color="bg-green-500" />
                  <DistBar label="🧩 Puzzles" count={s.distribution.puzzles} total={s.totalItems} color="bg-blue-500" />
                  <DistBar label="🐴 Plowhorses" count={s.distribution.plowhorses} total={s.totalItems} color="bg-yellow-500" />
                  <DistBar label="🐕 Dogs" count={s.distribution.dogs} total={s.totalItems} color="bg-red-500" />
                </div>
              </div>
              <div className="bg-white rounded-xl border p-6">
                <h3 className="font-semibold mb-4">Quick Actions</h3>
                <div className="space-y-3 text-sm">
                  {s.overTargetItems > 0 && (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                      ⚠️ <strong>{s.overTargetItems} items</strong> are above your {s.targetFoodCostPct}% food cost target
                    </div>
                  )}
                  {s.opportunities.length > 0 && (
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                      🧩 <strong>{s.opportunities.length} Puzzles</strong> have high margins but low sales — promote them!
                    </div>
                  )}
                  {s.cutCandidates.length > 0 && (
                    <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
                      🐕 <strong>{s.cutCandidates.length} Dogs</strong> could be removed to simplify your menu
                    </div>
                  )}
                  {s.totalItems === 0 && (
                    <div className="bg-orange-50 border border-orange-200 rounded-lg p-3">
                      👋 Start by adding ingredients, then menu items with recipes!
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Ingredients Tab */}
        {tab === "ingredients" && (
          <div>
            <h2 className="text-2xl font-bold mb-6">Ingredients ({ingredients.length})</h2>
            <div className="bg-white rounded-xl border p-6 mb-6">
              <h3 className="font-semibold mb-3">Add Ingredient</h3>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                <input className="border rounded-lg px-3 py-2 text-sm" placeholder="Name (e.g. Chicken Breast)" value={ingName} onChange={e => setIngName(e.target.value)} />
                <select className="border rounded-lg px-3 py-2 text-sm" value={ingUnit} onChange={e => setIngUnit(e.target.value)}>
                  {UNITS.map(u => <option key={u} value={u}>{u}</option>)}
                </select>
                <input className="border rounded-lg px-3 py-2 text-sm" placeholder="Cost per unit" type="number" step="0.01" value={ingCost} onChange={e => setIngCost(e.target.value)} />
                <input className="border rounded-lg px-3 py-2 text-sm" placeholder="Supplier (optional)" value={ingSupplier} onChange={e => setIngSupplier(e.target.value)} />
                <button onClick={addIngredient} className="bg-orange-600 text-white rounded-lg px-4 py-2 text-sm font-semibold hover:bg-orange-700">+ Add</button>
              </div>
            </div>
            <div className="bg-white rounded-xl border overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="text-left px-4 py-3 font-medium">Name</th>
                    <th className="text-left px-4 py-3 font-medium">Unit</th>
                    <th className="text-right px-4 py-3 font-medium">Cost/Unit</th>
                    <th className="text-left px-4 py-3 font-medium">Supplier</th>
                    <th className="text-right px-4 py-3 font-medium"></th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {ingredients.map(ing => (
                    <tr key={ing.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 font-medium">{ing.name}</td>
                      <td className="px-4 py-3 text-gray-500">{ing.unit}</td>
                      <td className="px-4 py-3 text-right">${Number(ing.cost_per_unit).toFixed(2)}</td>
                      <td className="px-4 py-3 text-gray-500">{ing.supplier || "—"}</td>
                      <td className="px-4 py-3 text-right">
                        <button onClick={() => deleteIngredient(ing.id)} className="text-red-500 hover:text-red-700 text-xs">Delete</button>
                      </td>
                    </tr>
                  ))}
                  {ingredients.length === 0 && (
                    <tr><td colSpan={5} className="px-4 py-8 text-center text-gray-400">No ingredients yet. Add your first one above!</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Menu Items Tab */}
        {tab === "menu" && (
          <div>
            <h2 className="text-2xl font-bold mb-6">Menu Items ({menuItems.length})</h2>
            <div className="bg-white rounded-xl border p-6 mb-6">
              <h3 className="font-semibold mb-3">Add Menu Item</h3>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                <input className="border rounded-lg px-3 py-2 text-sm" placeholder="Dish name" value={itemName} onChange={e => setItemName(e.target.value)} />
                <select className="border rounded-lg px-3 py-2 text-sm" value={itemCategory} onChange={e => setItemCategory(e.target.value)}>
                  {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
                <input className="border rounded-lg px-3 py-2 text-sm" placeholder="Menu price ($)" type="number" step="0.01" value={itemPrice} onChange={e => setItemPrice(e.target.value)} />
                <input className="border rounded-lg px-3 py-2 text-sm" placeholder="Avg sold/week" type="number" value={itemSold} onChange={e => setItemSold(e.target.value)} />
                <button onClick={addMenuItem} className="bg-orange-600 text-white rounded-lg px-4 py-2 text-sm font-semibold hover:bg-orange-700">+ Add</button>
              </div>
            </div>
            <div className="space-y-4">
              {menuItems.map(item => (
                <div key={item.id} className="bg-white rounded-xl border overflow-hidden">
                  <div className="flex items-center justify-between px-5 py-4 border-b bg-gray-50">
                    <div>
                      <span className="font-semibold">{item.name}</span>
                      <span className="ml-2 text-xs bg-gray-200 text-gray-600 px-2 py-0.5 rounded">{item.category}</span>
                    </div>
                    <div className="flex items-center gap-4 text-sm">
                      <span>Price: <strong>${Number(item.menu_price).toFixed(2)}</strong></span>
                      <span>Food Cost: <strong className={item.foodCostPct > 30 ? 'text-red-600' : 'text-green-600'}>${item.foodCost?.toFixed(2)} ({item.foodCostPct?.toFixed(1)}%)</strong></span>
                      <span>Profit: <strong className="text-green-600">${item.profit?.toFixed(2)}</strong></span>
                      <span className="text-gray-400">Sold: {item.avg_weekly_sold}/wk</span>
                      <button onClick={() => setEditingRecipe(editingRecipe === item.id ? null : item.id)} className="text-orange-600 hover:text-orange-800 font-medium">
                        {editingRecipe === item.id ? "Close" : "Edit Recipe"}
                      </button>
                      <button onClick={() => deleteMenuItem(item.id)} className="text-red-500 hover:text-red-700">Delete</button>
                    </div>
                  </div>
                  {/* Recipe lines */}
                  {item.recipe_lines && item.recipe_lines.length > 0 && (
                    <div className="px-5 py-2">
                      <div className="flex flex-wrap gap-2">
                        {item.recipe_lines.map(line => (
                          <span key={line.id} className="inline-flex items-center gap-1 text-xs bg-orange-50 border border-orange-200 rounded-full px-3 py-1">
                            {line.quantity} {line.unit} {line.ingredient?.name || "?"}
                            <span className="text-gray-400">(${(line.quantity * (line.ingredient?.cost_per_unit || 0)).toFixed(2)})</span>
                            {editingRecipe === item.id && (
                              <button onClick={() => deleteRecipeLine(line.id)} className="text-red-400 hover:text-red-600 ml-1">×</button>
                            )}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                  {/* Add recipe line */}
                  {editingRecipe === item.id && (
                    <div className="px-5 py-3 bg-orange-50 border-t flex gap-3 items-center">
                      <select className="border rounded-lg px-3 py-2 text-sm flex-1" value={recipeIngId} onChange={e => setRecipeIngId(e.target.value)}>
                        <option value="">Select ingredient...</option>
                        {ingredients.map(ing => <option key={ing.id} value={ing.id}>{ing.name} (${Number(ing.cost_per_unit).toFixed(2)}/{ing.unit})</option>)}
                      </select>
                      <input className="border rounded-lg px-3 py-2 text-sm w-24" placeholder="Qty" type="number" step="0.1" value={recipeQty} onChange={e => setRecipeQty(e.target.value)} />
                      <select className="border rounded-lg px-3 py-2 text-sm w-20" value={recipeUnit} onChange={e => setRecipeUnit(e.target.value)}>
                        {UNITS.map(u => <option key={u} value={u}>{u}</option>)}
                      </select>
                      <button onClick={() => addRecipeLine(item.id)} className="bg-orange-600 text-white rounded-lg px-4 py-2 text-sm font-semibold hover:bg-orange-700">+ Add</button>
                    </div>
                  )}
                </div>
              ))}
              {menuItems.length === 0 && (
                <div className="text-center py-12 text-gray-400">No menu items yet. Add ingredients first, then create dishes above!</div>
              )}
            </div>
          </div>
        )}

        {/* Matrix Tab */}
        {tab === "matrix" && analysis && (
          <div>
            <h2 className="text-2xl font-bold mb-6">Menu Engineering Matrix</h2>
            {analysis.matrix.length === 0 ? (
              <div className="text-center py-12 text-gray-400">Add menu items with recipes and sales data to see your matrix.</div>
            ) : (
              <>
                {/* Visual Matrix Grid */}
                <div className="grid grid-cols-2 gap-4 mb-8">
                  {["Star", "Puzzle", "Plowhorse", "Dog"].map(cls => {
                    const items = analysis.matrix.filter(i => i.classification === cls);
                    const colors: Record<string, string> = { Star: "bg-green-50 border-green-200", Puzzle: "bg-blue-50 border-blue-200", Plowhorse: "bg-yellow-50 border-yellow-200", Dog: "bg-red-50 border-red-200" };
                    const emojis: Record<string, string> = { Star: "⭐", Puzzle: "🧩", Plowhorse: "🐴", Dog: "🐕" };
                    return (
                      <div key={cls} className={`rounded-xl border-2 ${colors[cls]} p-5`}>
                        <h3 className="font-bold text-lg mb-3">{emojis[cls]} {cls}s ({items.length})</h3>
                        <div className="space-y-2">
                          {items.map(item => (
                            <div key={item.id} className="bg-white/60 rounded-lg p-3 flex justify-between items-center text-sm">
                              <div>
                                <span className="font-medium">{item.name}</span>
                                <span className="text-gray-500 ml-2">{item.category}</span>
                              </div>
                              <div className="text-right">
                                <div className="font-semibold">${item.profit.toFixed(2)} profit</div>
                                <div className="text-xs text-gray-500">{item.avgWeeklySold || item.avg_weekly_sold}/wk · {item.foodCostPct}% cost</div>
                              </div>
                            </div>
                          ))}
                          {items.length === 0 && <p className="text-sm text-gray-400">None</p>}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Recommendations */}
                <div className="bg-white rounded-xl border p-6">
                  <h3 className="font-semibold text-lg mb-4">📋 Recommendations</h3>
                  <div className="space-y-3 text-sm">
                    {analysis.matrix.map(item => (
                      <div key={item.id} className="flex items-start gap-3 py-2 border-b last:border-0">
                        <span className="text-xl">{item.emoji}</span>
                        <div>
                          <span className="font-medium">{item.name}</span>
                          <span className="text-gray-500 ml-1">(${item.menuPrice} · {item.foodCostPct}% food cost)</span>
                          <p className="text-gray-600 mt-0.5">{item.action}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function StatCard({ label, value, color, sub }: { label: string; value: string | number; color?: string; sub?: string }) {
  const c = color === "green" ? "text-green-600" : color === "red" ? "text-red-600" : "text-gray-900";
  return (
    <div className="bg-white rounded-xl border p-5">
      <p className="text-sm text-gray-500">{label}</p>
      <p className={`text-2xl font-bold mt-1 ${c}`}>{value}</p>
      {sub && <p className="text-xs text-gray-400 mt-1">{sub}</p>}
    </div>
  );
}

function DistBar({ label, count, total, color }: { label: string; count: number; total: number; color: string }) {
  const pct = total > 0 ? (count / total) * 100 : 0;
  return (
    <div>
      <div className="flex justify-between text-sm mb-1">
        <span>{label}</span>
        <span className="text-gray-500">{count} ({Math.round(pct)}%)</span>
      </div>
      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
        <div className={`h-full ${color} rounded-full`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
