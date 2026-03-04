"use client";
import { useState, useMemo } from "react";
interface MenuItem { id: string; name: string; category: string; price: number; foodCost: number; unitsSold: number; }
interface AnalysisResult { item: MenuItem; foodCostPct: number; contribution: number; totalRevenue: number; totalProfit: number; popularityIndex: number; profitabilityIndex: number; classification: "Star" | "Puzzle" | "Plow Horse" | "Dog"; }
const SAMPLE: MenuItem[] = [
  { id:"1", name:"Grilled Salmon", category:"Entrées", price:28, foodCost:9.5, unitsSold:145 },
  { id:"2", name:"Ribeye Steak", category:"Entrées", price:42, foodCost:18, unitsSold:120 },
  { id:"3", name:"Caesar Salad", category:"Starters", price:14, foodCost:3.2, unitsSold:210 },
  { id:"4", name:"Truffle Fries", category:"Sides", price:12, foodCost:4.8, unitsSold:180 },
  { id:"5", name:"Lobster Bisque", category:"Starters", price:16, foodCost:7.5, unitsSold:65 },
  { id:"6", name:"Chicken Parmesan", category:"Entrées", price:22, foodCost:6, unitsSold:195 },
  { id:"7", name:"Tiramisu", category:"Desserts", price:11, foodCost:2.8, unitsSold:130 },
  { id:"8", name:"Chocolate Lava Cake", category:"Desserts", price:13, foodCost:4.2, unitsSold:85 },
  { id:"9", name:"Fish Tacos", category:"Entrées", price:18, foodCost:5.5, unitsSold:160 },
  { id:"10", name:"Wagyu Slider", category:"Starters", price:19, foodCost:11, unitsSold:40 },
];
const CLS_INFO: Record<string,{emoji:string;color:string;bg:string;desc:string;action:string}> = {
  Star:{emoji:"⭐",color:"text-yellow-400",bg:"bg-yellow-400/10 border-yellow-400/30",desc:"High profit, high popularity",action:"Promote heavily. Feature on menu."},
  Puzzle:{emoji:"🧩",color:"text-purple-400",bg:"bg-purple-400/10 border-purple-400/30",desc:"High profit, low popularity",action:"Rebrand, reposition, server recs."},
  "Plow Horse":{emoji:"🐴",color:"text-blue-400",bg:"bg-blue-400/10 border-blue-400/30",desc:"Low profit, high popularity",action:"Raise price or reduce cost."},
  Dog:{emoji:"🐕",color:"text-red-400",bg:"bg-red-400/10 border-red-400/30",desc:"Low profit, low popularity",action:"Remove or completely reinvent."},
};
function gid(){return Math.random().toString(36).slice(2,9)}
export default function MenuProfit(){
  const[items,setItems]=useState<MenuItem[]>(SAMPLE);
  const[view,setView]=useState<"landing"|"app">("landing");
  const[editingId,setEditingId]=useState<string|null>(null);
  const[newItem,setNewItem]=useState<Partial<MenuItem>>({category:"Entrées"});
  const analysis=useMemo<AnalysisResult[]>(()=>{
    if(!items.length)return[];
    const totalUnits=items.reduce((s,i)=>s+i.unitsSold,0);
    const avgUnits=totalUnits/items.length;
    const contribs=items.map(i=>i.price-i.foodCost);
    const avgC=contribs.reduce((s,c)=>s+c,0)/contribs.length;
    return items.map((item,idx)=>{
      const contribution=contribs[idx];
      const foodCostPct=(item.foodCost/item.price)*100;
      const totalRevenue=item.price*item.unitsSold;
      const totalProfit=contribution*item.unitsSold;
      const popularityIndex=item.unitsSold/avgUnits;
      const profitabilityIndex=contribution/avgC;
      const isPopular=item.unitsSold>=avgUnits*0.7;
      const isProfitable=contribution>=avgC;
      let classification:AnalysisResult["classification"];
      if(isProfitable&&isPopular)classification="Star";
      else if(isProfitable&&!isPopular)classification="Puzzle";
      else if(!isProfitable&&isPopular)classification="Plow Horse";
      else classification="Dog";
      return{item,foodCostPct,contribution,totalRevenue,totalProfit,popularityIndex,profitabilityIndex,classification};
    });
  },[items]);
  const stats=useMemo(()=>{
    if(!analysis.length)return null;
    const totalRevenue=analysis.reduce((s,a)=>s+a.totalRevenue,0);
    const totalProfit=analysis.reduce((s,a)=>s+a.totalProfit,0);
    const totalCost=analysis.reduce((s,a)=>s+a.item.foodCost*a.item.unitsSold,0);
    const avgFoodCost=(totalCost/totalRevenue)*100;
    const stars=analysis.filter(a=>a.classification==="Star").length;
    const dogs=analysis.filter(a=>a.classification==="Dog").length;
    const puzzles=analysis.filter(a=>a.classification==="Puzzle").length;
    const plowHorses=analysis.filter(a=>a.classification==="Plow Horse").length;
    return{totalRevenue,totalProfit,avgFoodCost,stars,dogs,puzzles,plowHorses};
  },[analysis]);
  const addItem=()=>{
    if(!newItem.name||!newItem.price||!newItem.foodCost||newItem.unitsSold===undefined)return;
    setItems([...items,{id:gid(),name:newItem.name,category:newItem.category||"Entrées",price:newItem.price,foodCost:newItem.foodCost,unitsSold:newItem.unitsSold}]);
    setNewItem({category:"Entrées"});
  };
  const removeItem=(id:string)=>setItems(items.filter(i=>i.id!==id));
  const updateItem=(id:string,field:keyof MenuItem,value:string|number)=>{
    setItems(items.map(i=>(i.id===id?{...i,[field]:value}:i)));
  };
  const downloadReport=()=>{
    if(!stats)return;
    const lines:string[]=[
      "═══════════════════════════════════════════════════════",
      "       MENU ENGINEERING ANALYSIS REPORT",
      "       Generated by MenuProfit",
      "═══════════════════════════════════════════════════════","",
      `Date: ${new Date().toLocaleDateString()}`,
      `Items Analyzed: ${items.length}`,"",
      "── EXECUTIVE SUMMARY ──────────────────────────────────","",
      `Total Revenue:        $${stats.totalRevenue.toLocaleString()}`,
      `Total Gross Profit:   $${stats.totalProfit.toLocaleString()}`,
      `Avg Food Cost:        ${stats.avgFoodCost.toFixed(1)}%`,
      `Profit Margin:        ${((stats.totalProfit/stats.totalRevenue)*100).toFixed(1)}%`,"",
      `⭐ Stars: ${stats.stars} | 🧩 Puzzles: ${stats.puzzles} | 🐴 Plow Horses: ${stats.plowHorses} | 🐕 Dogs: ${stats.dogs}`,"",
      "── ITEM-BY-ITEM ANALYSIS ─────────────────────────────","",
    ];
    const sorted=[...analysis].sort((a,b)=>b.totalProfit-a.totalProfit);
    sorted.forEach((a,i)=>{
      const info=CLS_INFO[a.classification];
      lines.push(`${i+1}. ${a.item.name} [${info.emoji} ${a.classification}]`);
      lines.push(`   Price: $${a.item.price.toFixed(2)} | Food Cost: $${a.item.foodCost.toFixed(2)} (${a.foodCostPct.toFixed(1)}%) | Margin: $${a.contribution.toFixed(2)}`);
      lines.push(`   Units: ${a.item.unitsSold} | Revenue: $${a.totalRevenue.toLocaleString()} | Profit: $${a.totalProfit.toLocaleString()}`);
      lines.push(`   → ${info.action}`);
      lines.push("");
    });
    lines.push("── RECOMMENDATIONS ───────────────────────────────────","");
    const topStar=sorted.find(a=>a.classification==="Star");
    if(topStar)lines.push(`✅ Feature "${topStar.item.name}" prominently — top Star.`);
    const topDog=sorted.filter(a=>a.classification==="Dog").pop();
    if(topDog)lines.push(`❌ Consider removing "${topDog.item.name}" — lowest Dog.`);
    const topPlow=sorted.find(a=>a.classification==="Plow Horse");
    if(topPlow)lines.push(`🐴 Raise "${topPlow.item.name}" price ~8% to $${(topPlow.item.price*1.08).toFixed(2)}.`);
    const topPuzzle=sorted.find(a=>a.classification==="Puzzle");
    if(topPuzzle)lines.push(`🧩 Reposition "${topPuzzle.item.name}" — high margin, needs visibility.`);
    lines.push("","═══════════════════════════════════════════════════════","Report generated by MenuProfit");
    const blob=new Blob([lines.join("\n")],{type:"text/plain"});
    const url=URL.createObjectURL(blob);
    const a=document.createElement("a");
    a.href=url;a.download=`menu-analysis-${new Date().toISOString().slice(0,10)}.txt`;a.click();
    URL.revokeObjectURL(url);
  };

  if(view==="landing"){
    return(<div className="min-h-screen">
      <div className="max-w-5xl mx-auto px-6 pt-20 pb-16">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/30 rounded-full px-4 py-1.5 text-green-400 text-sm font-medium mb-6">🍽️ Menu Engineering Intelligence</div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">Discover which menu items<br/><span className="text-green-400">make you money</span> and which <span className="text-red-400">cost you</span></h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-8">Restaurant consultants charge <span className="line-through text-gray-500">$3,000–$5,000</span> for a menu engineering analysis. MenuProfit gives you the same insights for <span className="text-white font-semibold">$29/month</span>.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={()=>setView("app")} className="bg-green-500 hover:bg-green-400 text-gray-950 font-bold px-8 py-4 rounded-xl text-lg transition-colors">Analyze Your Menu Free →</button>
            <a href="#pricing" className="border border-gray-700 hover:border-gray-500 px-8 py-4 rounded-xl text-lg transition-colors text-center">See Pricing</a>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20">
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 text-center"><div className="text-3xl font-bold text-red-400 mb-2">60%</div><div className="text-gray-400">of restaurants fail in year one — most due to poor menu pricing</div></div>
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 text-center"><div className="text-3xl font-bold text-yellow-400 mb-2">$15K+</div><div className="text-gray-400">average annual loss from mispriced menu items</div></div>
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 text-center"><div className="text-3xl font-bold text-green-400 mb-2">23%</div><div className="text-gray-400">avg profit increase after menu engineering analysis</div></div>
        </div>
      </div>
      <div className="max-w-5xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">The Menu Engineering Matrix</h2>
        <p className="text-gray-400 text-center mb-12 max-w-2xl mx-auto">Developed by Kasavana & Smith at Michigan State. Used by every major restaurant group worldwide.</p>
        <div className="grid grid-cols-2 gap-4 max-w-2xl mx-auto">
          {Object.entries(CLS_INFO).map(([name,info])=>(<div key={name} className={`border rounded-xl p-5 ${info.bg}`}><div className="text-2xl mb-2">{info.emoji}</div><div className={`font-bold text-lg ${info.color}`}>{name}</div><div className="text-gray-400 text-sm mt-1">{info.desc}</div><div className="text-gray-300 text-sm mt-2">→ {info.action}</div></div>))}
        </div>
      </div>
      <div id="pricing" className="max-w-5xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Simple Pricing</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-8"><div className="text-sm text-gray-500 font-medium mb-2">FREE</div><div className="text-3xl font-bold mb-1">$0</div><div className="text-gray-500 text-sm mb-6">10 items, basic analysis</div><ul className="space-y-3 text-sm text-gray-300"><li>✓ Up to 10 menu items</li><li>✓ BCG classification</li><li>✓ Basic recommendations</li><li>✓ 1 downloadable report</li><li className="text-gray-600">✗ Historical tracking</li></ul><button onClick={()=>setView("app")} className="w-full mt-6 border border-gray-700 hover:border-gray-500 py-3 rounded-lg transition-colors font-medium">Start Free</button></div>
          <div className="bg-gray-900 border-2 border-green-500/50 rounded-xl p-8 relative"><div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-green-500 text-gray-950 text-xs font-bold px-3 py-1 rounded-full">MOST POPULAR</div><div className="text-sm text-green-400 font-medium mb-2">PRO</div><div className="text-3xl font-bold mb-1">$29<span className="text-lg text-gray-500">/mo</span></div><div className="text-gray-500 text-sm mb-6">Unlimited items & reports</div><ul className="space-y-3 text-sm text-gray-300"><li>✓ Unlimited menu items</li><li>✓ Full BCG matrix analysis</li><li>✓ Actionable recommendations</li><li>✓ Unlimited PDF reports</li><li>✓ Historical trend tracking</li><li>✓ Seasonal comparison</li></ul><button className="w-full mt-6 bg-green-500 hover:bg-green-400 text-gray-950 py-3 rounded-lg transition-colors font-bold">Start 14-Day Trial</button></div>
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-8"><div className="text-sm text-gray-500 font-medium mb-2">GROUP</div><div className="text-3xl font-bold mb-1">$79<span className="text-lg text-gray-500">/mo</span></div><div className="text-gray-500 text-sm mb-6">Multi-location</div><ul className="space-y-3 text-sm text-gray-300"><li>✓ Everything in Pro</li><li>✓ Up to 10 locations</li><li>✓ Cross-location comparison</li><li>✓ Team accounts (5 users)</li><li>✓ CSV/POS import</li></ul><button className="w-full mt-6 border border-gray-700 hover:border-gray-500 py-3 rounded-lg transition-colors font-medium">Contact Sales</button></div>
        </div>
      </div>
      <div className="max-w-5xl mx-auto px-6 py-16 text-center">
        <h2 className="text-3xl font-bold mb-4">Stop guessing. Start engineering.</h2>
        <p className="text-gray-400 mb-8">Every week you don&apos;t optimize your menu, you&apos;re leaving thousands on the table.</p>
        <button onClick={()=>setView("app")} className="bg-green-500 hover:bg-green-400 text-gray-950 font-bold px-8 py-4 rounded-xl text-lg transition-colors">Analyze Your Menu Now — Free →</button>
      </div>
      <footer className="border-t border-gray-800 py-8 text-center text-gray-600 text-sm">MenuProfit © 2026</footer>
    </div>);
  }

  return(<div className="min-h-screen">
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="flex items-center justify-between mb-8">
        <div><button onClick={()=>setView("landing")} className="text-gray-500 hover:text-gray-300 text-sm mb-2 block">← Back</button><h1 className="text-2xl font-bold">🍽️ Menu Engineering Analysis</h1></div>
        <div className="flex gap-3">
          <button onClick={()=>setItems(SAMPLE)} className="text-sm border border-gray-700 hover:border-gray-500 px-4 py-2 rounded-lg transition-colors">Load Sample</button>
          <button onClick={downloadReport} disabled={!items.length} className="text-sm bg-green-500 hover:bg-green-400 disabled:opacity-30 text-gray-950 font-bold px-4 py-2 rounded-lg transition-colors">📥 Download Report</button>
        </div>
      </div>
      {stats&&(<div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-4"><div className="text-gray-500 text-xs font-medium mb-1">TOTAL REVENUE</div><div className="text-2xl font-bold">${stats.totalRevenue.toLocaleString()}</div></div>
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-4"><div className="text-gray-500 text-xs font-medium mb-1">GROSS PROFIT</div><div className="text-2xl font-bold text-green-400">${stats.totalProfit.toLocaleString()}</div></div>
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-4"><div className="text-gray-500 text-xs font-medium mb-1">AVG FOOD COST</div><div className={`text-2xl font-bold ${stats.avgFoodCost>35?"text-red-400":stats.avgFoodCost>30?"text-yellow-400":"text-green-400"}`}>{stats.avgFoodCost.toFixed(1)}%</div></div>
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-4"><div className="text-gray-500 text-xs font-medium mb-1">PROFIT MARGIN</div><div className="text-2xl font-bold">{((stats.totalProfit/stats.totalRevenue)*100).toFixed(1)}%</div></div>
      </div>)}
      {stats&&(<div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {(["Star","Puzzle","Plow Horse","Dog"] as const).map(cls=>{const info=CLS_INFO[cls];const count=analysis.filter(a=>a.classification===cls).length;return(<div key={cls} className={`border rounded-xl p-4 ${info.bg}`}><div className="flex items-center gap-2 mb-1"><span className="text-xl">{info.emoji}</span><span className={`font-bold ${info.color}`}>{cls}s</span></div><div className="text-3xl font-bold">{count}</div><div className="text-gray-500 text-xs mt-1">{info.desc}</div></div>);})}
      </div>)}
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 mb-6">
        <h3 className="font-semibold text-sm text-gray-400 mb-3">ADD MENU ITEM</h3>
        <div className="grid grid-cols-2 md:grid-cols-6 gap-3">
          <input placeholder="Item name" value={newItem.name||""} onChange={e=>setNewItem({...newItem,name:e.target.value})} className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm col-span-2 md:col-span-1 focus:outline-none focus:border-green-500"/>
          <select value={newItem.category||"Entrées"} onChange={e=>setNewItem({...newItem,category:e.target.value})} className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-green-500">{["Starters","Entrées","Sides","Desserts","Drinks"].map(c=><option key={c}>{c}</option>)}</select>
          <input type="number" placeholder="Price ($)" value={newItem.price||""} onChange={e=>setNewItem({...newItem,price:parseFloat(e.target.value)||0})} className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-green-500"/>
          <input type="number" placeholder="Food cost ($)" value={newItem.foodCost||""} onChange={e=>setNewItem({...newItem,foodCost:parseFloat(e.target.value)||0})} className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-green-500"/>
          <input type="number" placeholder="Units sold" value={newItem.unitsSold||""} onChange={e=>setNewItem({...newItem,unitsSold:parseInt(e.target.value)||0})} className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-green-500"/>
          <button onClick={addItem} className="bg-green-500 hover:bg-green-400 text-gray-950 font-bold rounded-lg px-4 py-2 text-sm transition-colors">+ Add</button>
        </div>
      </div>
      <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-x-auto">
        <table className="w-full text-sm">
          <thead><tr className="border-b border-gray-800 text-gray-500 text-xs">
            <th className="text-left p-3 font-medium">ITEM</th><th className="text-left p-3 font-medium">CAT</th><th className="text-right p-3 font-medium">PRICE</th><th className="text-right p-3 font-medium">COST</th><th className="text-right p-3 font-medium">COST%</th><th className="text-right p-3 font-medium">MARGIN</th><th className="text-right p-3 font-medium">UNITS</th><th className="text-right p-3 font-medium">PROFIT</th><th className="text-center p-3 font-medium">CLASS</th><th className="p-3"></th>
          </tr></thead>
          <tbody>{analysis.sort((a,b)=>b.totalProfit-a.totalProfit).map(a=>{
            const info=CLS_INFO[a.classification];const isE=editingId===a.item.id;
            return(<tr key={a.item.id} className="border-b border-gray-800/50 hover:bg-gray-800/30">
              <td className="p-3 font-medium">{isE?<input value={a.item.name} onChange={e=>updateItem(a.item.id,"name",e.target.value)} className="bg-gray-800 border border-gray-700 rounded px-2 py-1 text-sm w-full"/>:a.item.name}</td>
              <td className="p-3 text-gray-400">{a.item.category}</td>
              <td className="p-3 text-right">{isE?<input type="number" value={a.item.price} onChange={e=>updateItem(a.item.id,"price",parseFloat(e.target.value)||0)} className="bg-gray-800 border border-gray-700 rounded px-2 py-1 text-sm w-20 text-right"/>:`$${a.item.price.toFixed(2)}`}</td>
              <td className="p-3 text-right text-gray-400">{isE?<input type="number" value={a.item.foodCost} onChange={e=>updateItem(a.item.id,"foodCost",parseFloat(e.target.value)||0)} className="bg-gray-800 border border-gray-700 rounded px-2 py-1 text-sm w-20 text-right"/>:`$${a.item.foodCost.toFixed(2)}`}</td>
              <td className={`p-3 text-right ${a.foodCostPct>35?"text-red-400":a.foodCostPct>30?"text-yellow-400":"text-green-400"}`}>{a.foodCostPct.toFixed(1)}%</td>
              <td className="p-3 text-right text-green-400">${a.contribution.toFixed(2)}</td>
              <td className="p-3 text-right">{isE?<input type="number" value={a.item.unitsSold} onChange={e=>updateItem(a.item.id,"unitsSold",parseInt(e.target.value)||0)} className="bg-gray-800 border border-gray-700 rounded px-2 py-1 text-sm w-20 text-right"/>:a.item.unitsSold}</td>
              <td className="p-3 text-right font-semibold">${a.totalProfit.toLocaleString()}</td>
              <td className="p-3 text-center"><span className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full ${info.bg} ${info.color}`}>{info.emoji} {a.classification}</span></td>
              <td className="p-3"><div className="flex gap-1"><button onClick={()=>setEditingId(isE?null:a.item.id)} className="text-gray-500 hover:text-gray-300 text-xs">{isE?"✓":"✏️"}</button><button onClick={()=>removeItem(a.item.id)} className="text-gray-500 hover:text-red-400 text-xs">🗑</button></div></td>
            </tr>);
          })}</tbody>
        </table>
      </div>
      {analysis.length>0&&(<div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
          <h3 className="font-bold text-lg mb-4">🎯 Recommended Actions</h3>
          <div className="space-y-4">
            {analysis.filter(a=>a.classification==="Star").slice(0,2).map(a=>(<div key={a.item.id} className="flex items-start gap-3"><span className="text-green-400 mt-0.5">▲</span><div><div className="font-medium text-sm">Promote &ldquo;{a.item.name}&rdquo;</div><div className="text-gray-500 text-xs">Star — feature in highlights and server recommendations.</div></div></div>))}
            {analysis.filter(a=>a.classification==="Dog").map(a=>(<div key={a.item.id} className="flex items-start gap-3"><span className="text-red-400 mt-0.5">▼</span><div><div className="font-medium text-sm">Consider removing &ldquo;{a.item.name}&rdquo;</div><div className="text-gray-500 text-xs">Dog — {a.foodCostPct.toFixed(0)}% food cost, only {a.item.unitsSold} units. Replace or rework.</div></div></div>))}
            {analysis.filter(a=>a.classification==="Plow Horse").slice(0,2).map(a=>{const sp=(a.item.price*1.08).toFixed(2);return(<div key={a.item.id} className="flex items-start gap-3"><span className="text-blue-400 mt-0.5">→</span><div><div className="font-medium text-sm">Reprice &ldquo;{a.item.name}&rdquo; to ~${sp}</div><div className="text-gray-500 text-xs">Plow Horse — popular enough ({a.item.unitsSold} units) for +8%. Adds ${((a.item.price*0.08)*a.item.unitsSold).toFixed(0)} revenue.</div></div></div>);})}
            {analysis.filter(a=>a.classification==="Puzzle").slice(0,2).map(a=>(<div key={a.item.id} className="flex items-start gap-3"><span className="text-purple-400 mt-0.5">◆</span><div><div className="font-medium text-sm">Reposition &ldquo;{a.item.name}&rdquo;</div><div className="text-gray-500 text-xs">Puzzle — ${a.contribution.toFixed(2)} margin but low volume. Rename or move on menu.</div></div></div>))}
          </div>
        </div>
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
          <h3 className="font-bold text-lg mb-4">📊 Profit Impact Estimate</h3>
          <div className="space-y-4">
            {stats&&stats.dogs>0&&(<div className="bg-red-400/5 border border-red-400/20 rounded-lg p-4"><div className="text-red-400 font-medium text-sm">Dogs costing you</div><div className="text-2xl font-bold text-red-400">${analysis.filter(a=>a.classification==="Dog").reduce((s,a)=>s+a.item.foodCost*a.item.unitsSold,0).toLocaleString()}</div><div className="text-gray-500 text-xs mt-1">in food costs for underperforming items</div></div>)}
            {analysis.filter(a=>a.classification==="Plow Horse").length>0&&(<div className="bg-blue-400/5 border border-blue-400/20 rounded-lg p-4"><div className="text-blue-400 font-medium text-sm">Plow Horse repricing opportunity</div><div className="text-2xl font-bold text-blue-400">+${analysis.filter(a=>a.classification==="Plow Horse").reduce((s,a)=>s+a.item.price*0.08*a.item.unitsSold,0).toFixed(0)}</div><div className="text-gray-500 text-xs mt-1">additional revenue from 8% price increase</div></div>)}
            {analysis.filter(a=>a.classification==="Puzzle").length>0&&(<div className="bg-purple-400/5 border border-purple-400/20 rounded-lg p-4"><div className="text-purple-400 font-medium text-sm">Puzzle promotion potential</div><div className="text-2xl font-bold text-purple-400">+${analysis.filter(a=>a.classification==="Puzzle").reduce((s,a)=>s+a.contribution*a.item.unitsSold*0.5,0).toFixed(0)}</div><div className="text-gray-500 text-xs mt-1">if Puzzles reach 50% more sales</div></div>)}
          </div>
        </div>
      </div>)}
    </div>
  </div>);
}
