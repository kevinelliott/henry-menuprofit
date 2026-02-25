-- MenuProfit Schema
-- Restaurant menu engineering & profitability analysis

-- Restaurants (accounts)
CREATE TABLE restaurants (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  currency TEXT DEFAULT 'USD',
  target_food_cost_pct NUMERIC(5,2) DEFAULT 30.00,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Ingredients (the raw materials)
CREATE TABLE ingredients (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  restaurant_id UUID REFERENCES restaurants(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  unit TEXT NOT NULL, -- oz, lb, each, ml, L, g, kg
  cost_per_unit NUMERIC(10,4) NOT NULL,
  supplier TEXT,
  last_updated TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(restaurant_id, name)
);

-- Menu items (dishes on the menu)
CREATE TABLE menu_items (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  restaurant_id UUID REFERENCES restaurants(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  category TEXT NOT NULL, -- appetizer, entree, dessert, drink, side
  menu_price NUMERIC(10,2) NOT NULL,
  avg_weekly_sold INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Recipe lines (ingredients in a menu item)
CREATE TABLE recipe_lines (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  menu_item_id UUID REFERENCES menu_items(id) ON DELETE CASCADE,
  ingredient_id UUID REFERENCES ingredients(id) ON DELETE CASCADE,
  quantity NUMERIC(10,4) NOT NULL,
  unit TEXT NOT NULL
);

-- Price history (track ingredient cost changes)
CREATE TABLE price_history (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  ingredient_id UUID REFERENCES ingredients(id) ON DELETE CASCADE,
  old_cost NUMERIC(10,4),
  new_cost NUMERIC(10,4) NOT NULL,
  changed_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE restaurants ENABLE ROW LEVEL SECURITY;
ALTER TABLE ingredients ENABLE ROW LEVEL SECURITY;
ALTER TABLE menu_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE recipe_lines ENABLE ROW LEVEL SECURITY;
ALTER TABLE price_history ENABLE ROW LEVEL SECURITY;

-- Policies (service role bypass for API routes)
CREATE POLICY "Service role full access" ON restaurants FOR ALL USING (true);
CREATE POLICY "Service role full access" ON ingredients FOR ALL USING (true);
CREATE POLICY "Service role full access" ON menu_items FOR ALL USING (true);
CREATE POLICY "Service role full access" ON recipe_lines FOR ALL USING (true);
CREATE POLICY "Service role full access" ON price_history FOR ALL USING (true);

-- Indexes
CREATE INDEX idx_ingredients_restaurant ON ingredients(restaurant_id);
CREATE INDEX idx_menu_items_restaurant ON menu_items(restaurant_id);
CREATE INDEX idx_recipe_lines_menu_item ON recipe_lines(menu_item_id);
CREATE INDEX idx_price_history_ingredient ON price_history(ingredient_id);
