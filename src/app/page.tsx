export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-orange-50 via-white to-amber-50">
        <div className="mx-auto max-w-6xl px-6 py-24 text-center">
          <div className="mb-6 inline-block rounded-full bg-orange-100 px-4 py-1.5 text-sm font-medium text-orange-700">
            🍽️ Built for restaurant owners, not accountants
          </div>
          <h1 className="text-5xl font-bold tracking-tight text-gray-900 sm:text-6xl leading-tight">
            Know which menu items<br />
            <span className="text-orange-600">make you money</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-xl text-gray-600">
            MenuProfit calculates your food cost per dish, maps your menu on an engineering matrix,
            and tells you exactly which items to promote, reprice, or cut. <strong>$15/mo — not $200.</strong>
          </p>
          <div className="mt-10 flex justify-center gap-4">
            <a href="/dashboard" className="rounded-lg bg-orange-600 px-8 py-3.5 text-lg font-semibold text-white shadow-lg hover:bg-orange-700 transition">
              Start Free →
            </a>
            <a href="#how" className="rounded-lg border-2 border-gray-300 px-8 py-3.5 text-lg font-semibold text-gray-700 hover:border-gray-400 transition">
              See How It Works
            </a>
          </div>
          <p className="mt-4 text-sm text-gray-500">Free for up to 10 menu items · No credit card required</p>
        </div>
      </section>

      {/* Problem */}
      <section className="bg-white py-20 px-6">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold text-center mb-4">The Problem Every Restaurant Owner Knows</h2>
          <p className="text-center text-lg text-gray-600 mb-12">You&apos;re busy running a restaurant. You don&apos;t have time to calculate food cost percentages on a spreadsheet.</p>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="rounded-xl border border-red-100 bg-red-50 p-6">
              <div className="text-3xl mb-3">📉</div>
              <h3 className="font-semibold text-lg mb-2">Hidden Money Losers</h3>
              <p className="text-gray-600">Your best-selling dish might be losing you money. Without food costing, you&apos;re flying blind.</p>
            </div>
            <div className="rounded-xl border border-red-100 bg-red-50 p-6">
              <div className="text-3xl mb-3">📊</div>
              <h3 className="font-semibold text-lg mb-2">Spreadsheet Hell</h3>
              <p className="text-gray-600">Excel formulas break. Prices change. Nobody updates the sheet. Sound familiar?</p>
            </div>
            <div className="rounded-xl border border-red-100 bg-red-50 p-6">
              <div className="text-3xl mb-3">💸</div>
              <h3 className="font-semibold text-lg mb-2">Overpriced Software</h3>
              <p className="text-gray-600">MarketMan is $239/mo. BlueCart is $200+. You just need food cost math, not an ERP.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how" className="bg-gray-50 py-20 px-6">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
          <div className="space-y-8">
            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-orange-600 text-white flex items-center justify-center text-xl font-bold">1</div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Add Your Ingredients & Costs</h3>
                <p className="text-gray-600">Enter what you buy: chicken breast at $3.50/lb, olive oil at $0.15/oz. Update prices when suppliers change — we track the history.</p>
              </div>
            </div>
            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-orange-600 text-white flex items-center justify-center text-xl font-bold">2</div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Build Your Recipes</h3>
                <p className="text-gray-600">For each menu item, list the ingredients and quantities. We instantly calculate the food cost per plate.</p>
              </div>
            </div>
            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-orange-600 text-white flex items-center justify-center text-xl font-bold">3</div>
              <div>
                <h3 className="text-xl font-semibold mb-2">See Your Menu Engineering Matrix</h3>
                <p className="text-gray-600">Every item gets classified as a <strong>⭐ Star</strong> (promote), <strong>🧩 Puzzle</strong> (upsell more), <strong>🐴 Plowhorse</strong> (raise price), or <strong>🐕 Dog</strong> (cut it). Instant, actionable insights.</p>
              </div>
            </div>
            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-orange-600 text-white flex items-center justify-center text-xl font-bold">4</div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Take Action & Track Impact</h3>
                <p className="text-gray-600">When you reprice a dish or cut a dog, see the impact on your weekly profit immediately. Track ingredient cost changes over time.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Matrix Preview */}
      <section className="bg-white py-20 px-6">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold text-center mb-4">The Menu Engineering Matrix</h2>
          <p className="text-center text-gray-600 mb-12">Used by the world&apos;s best restaurants. Now affordable for yours.</p>
          <div className="grid grid-cols-2 gap-4 max-w-2xl mx-auto">
            <div className="rounded-xl bg-green-50 border-2 border-green-200 p-6 text-center">
              <div className="text-4xl mb-2">⭐</div>
              <h3 className="font-bold text-lg text-green-800">Stars</h3>
              <p className="text-sm text-green-700 mt-1">High profit + High popularity</p>
              <p className="text-xs text-green-600 mt-2">Promote heavily. Your moneymakers.</p>
            </div>
            <div className="rounded-xl bg-blue-50 border-2 border-blue-200 p-6 text-center">
              <div className="text-4xl mb-2">🧩</div>
              <h3 className="font-bold text-lg text-blue-800">Puzzles</h3>
              <p className="text-sm text-blue-700 mt-1">High profit + Low popularity</p>
              <p className="text-xs text-blue-600 mt-2">Hidden gems. Reposition & upsell.</p>
            </div>
            <div className="rounded-xl bg-yellow-50 border-2 border-yellow-200 p-6 text-center">
              <div className="text-4xl mb-2">🐴</div>
              <h3 className="font-bold text-lg text-yellow-800">Plowhorses</h3>
              <p className="text-sm text-yellow-700 mt-1">Low profit + High popularity</p>
              <p className="text-xs text-yellow-600 mt-2">Popular but costly. Optimize recipe or raise price.</p>
            </div>
            <div className="rounded-xl bg-red-50 border-2 border-red-200 p-6 text-center">
              <div className="text-4xl mb-2">🐕</div>
              <h3 className="font-bold text-lg text-red-800">Dogs</h3>
              <p className="text-sm text-red-700 mt-1">Low profit + Low popularity</p>
              <p className="text-xs text-red-600 mt-2">Nobody orders it, you don&apos;t make money. Cut it.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="bg-gray-50 py-20 px-6">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-3xl font-bold text-center mb-4">Simple, Honest Pricing</h2>
          <p className="text-center text-gray-600 mb-12">No hidden fees. No contracts. Cancel anytime.</p>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="rounded-2xl bg-white border border-gray-200 p-8">
              <h3 className="font-semibold text-lg">Free</h3>
              <p className="text-4xl font-bold mt-2">$0</p>
              <p className="text-gray-500 mt-1">forever</p>
              <ul className="mt-6 space-y-3 text-sm text-gray-600">
                <li>✓ Up to 10 menu items</li>
                <li>✓ Unlimited ingredients</li>
                <li>✓ Menu engineering matrix</li>
                <li>✓ Food cost calculator</li>
              </ul>
              <a href="/dashboard" className="mt-8 block text-center rounded-lg border-2 border-orange-600 py-2.5 font-semibold text-orange-600 hover:bg-orange-50 transition">Get Started</a>
            </div>
            <div className="rounded-2xl bg-white border-2 border-orange-500 p-8 relative shadow-lg">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-orange-600 text-white text-xs font-bold px-3 py-1 rounded-full">MOST POPULAR</div>
              <h3 className="font-semibold text-lg">Pro</h3>
              <p className="text-4xl font-bold mt-2">$15<span className="text-lg font-normal text-gray-500">/mo</span></p>
              <p className="text-gray-500 mt-1">per restaurant</p>
              <ul className="mt-6 space-y-3 text-sm text-gray-600">
                <li>✓ Unlimited menu items</li>
                <li>✓ Unlimited ingredients</li>
                <li>✓ Menu engineering matrix</li>
                <li>✓ Ingredient price tracking</li>
                <li>✓ CSV import/export</li>
                <li>✓ Profit trend reports</li>
              </ul>
              <a href="/dashboard" className="mt-8 block text-center rounded-lg bg-orange-600 py-2.5 font-semibold text-white hover:bg-orange-700 transition">Start Free Trial</a>
            </div>
            <div className="rounded-2xl bg-white border border-gray-200 p-8">
              <h3 className="font-semibold text-lg">Multi-Location</h3>
              <p className="text-4xl font-bold mt-2">$39<span className="text-lg font-normal text-gray-500">/mo</span></p>
              <p className="text-gray-500 mt-1">up to 5 locations</p>
              <ul className="mt-6 space-y-3 text-sm text-gray-600">
                <li>✓ Everything in Pro</li>
                <li>✓ Multi-location support</li>
                <li>✓ Cross-location comparison</li>
                <li>✓ Team access (5 users)</li>
                <li>✓ Priority support</li>
              </ul>
              <a href="/dashboard" className="mt-8 block text-center rounded-lg border-2 border-orange-600 py-2.5 font-semibold text-orange-600 hover:bg-orange-50 transition">Start Free Trial</a>
            </div>
          </div>
        </div>
      </section>

      {/* Competitor Comparison */}
      <section className="bg-white py-20 px-6">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold text-center mb-12">Why Not Just Use...</h2>
          <div className="space-y-4">
            {[
              { name: "MarketMan", price: "$239/mo", issue: "Full inventory management system. You're paying for 90% of features you don't need." },
              { name: "BlueCart", price: "$200+/mo", issue: "Ordering platform with costing bolted on. Requires supplier integration." },
              { name: "Recipe Costing Calculator", price: "$49/mo", issue: "Decent tool but no menu engineering matrix. Just raw food cost numbers." },
              { name: "Excel / Google Sheets", price: "Free", issue: "Formulas break, nobody updates it, no menu engineering analysis. You know the drill." },
              { name: "MenuProfit", price: "$15/mo", issue: "Food costing + menu engineering matrix + actionable recommendations. Just what you need.", highlight: true },
            ].map((c, i) => (
              <div key={i} className={`flex items-center justify-between rounded-xl p-5 ${c.highlight ? 'bg-orange-50 border-2 border-orange-300' : 'bg-gray-50 border border-gray-200'}`}>
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <span className={`font-semibold text-lg ${c.highlight ? 'text-orange-700' : ''}`}>{c.name}</span>
                    <span className={`text-sm font-medium px-2 py-0.5 rounded ${c.highlight ? 'bg-orange-200 text-orange-800' : 'bg-gray-200 text-gray-700'}`}>{c.price}</span>
                  </div>
                  <p className={`text-sm mt-1 ${c.highlight ? 'text-orange-600 font-medium' : 'text-gray-500'}`}>{c.issue}</p>
                </div>
                {c.highlight && <span className="text-2xl">✅</span>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-orange-600 py-20 px-6 text-center">
        <div className="mx-auto max-w-2xl">
          <h2 className="text-3xl font-bold text-white mb-4">Stop Guessing. Start Profiting.</h2>
          <p className="text-orange-100 text-lg mb-8">
            The average restaurant runs on 3-5% net margins. A 2% food cost reduction on a $500K/year restaurant saves $10,000. MenuProfit pays for itself in the first week.
          </p>
          <a href="/dashboard" className="inline-block rounded-lg bg-white px-8 py-3.5 text-lg font-semibold text-orange-700 shadow-lg hover:bg-orange-50 transition">
            Try Free — No Credit Card Required →
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12 px-6">
        <div className="mx-auto max-w-4xl flex flex-col md:flex-row justify-between items-center">
          <div>
            <span className="text-white font-bold text-lg">🍽️ MenuProfit</span>
            <p className="text-sm mt-1">Menu engineering for the rest of us.</p>
          </div>
          <div className="flex gap-6 mt-4 md:mt-0 text-sm">
            <a href="#pricing" className="hover:text-white">Pricing</a>
            <a href="#how" className="hover:text-white">How It Works</a>
            <a href="/dashboard" className="hover:text-white">Dashboard</a>
          </div>
          <p className="text-xs mt-4 md:mt-0">© 2026 MenuProfit</p>
        </div>
      </footer>
    </main>
  );
}
