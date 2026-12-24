/*
 * PRICE LIST — edit this file to change what the website shows.
 * price = AED before VAT (the website adds 5% VAT when showing it). null = "Price on request".
 * stock: true = "In stock", false = "On request" (flip to true for items you hold).
 */
export type Product = { id: string; group: string; name: string; spec: string; price: number | null; stock: boolean };

const rows: [string, string, string, string, number | null][] = [
  // id, group, name, spec, price
  ["EXT-ABC-1", "Extinguishers", "ABC Dry Powder Fire Extinguisher 1 kg", "Multi-purpose dry powder.", 42.55],
  ["EXT-ABC-2", "Extinguishers", "ABC Dry Powder Fire Extinguisher 2 kg", "Multi-purpose dry powder.", 75],
  ["EXT-ABC-4", "Extinguishers", "ABC Dry Powder Fire Extinguisher 4 kg", "Multi-purpose dry powder.", 90],
  ["EXT-ABC-6", "Extinguishers", "ABC Dry Powder Fire Extinguisher 6 kg", "Multi-purpose dry powder.", 110],
  ["EXT-ABC-9", "Extinguishers", "ABC Dry Powder Fire Extinguisher 9 kg", "Multi-purpose dry powder.", null],
  ["EXT-CO2-2", "Extinguishers", "Carbon Dioxide Fire Extinguisher 2 kg", "For electrical equipment and server rooms.", 130],
  ["EXT-CO2-5", "Extinguishers", "Carbon Dioxide Fire Extinguisher 5 kg", "For electrical equipment and server rooms.", 215],
  ["EXT-CO2-10", "Extinguishers", "Carbon Dioxide Fire Extinguisher 10 kg", "For electrical equipment and server rooms.", 510],
  ["EXT-FOAM-6", "Extinguishers", "Foam Fire Extinguisher 6 L", "For flammable liquids and general fires.", 89.6],
  ["EXT-FOAM-9", "Extinguishers", "Foam Fire Extinguisher 9 L", "For flammable liquids and general fires.", 115],
  ["AUTO-45", "Automatic and trolley", "Automatic Ceiling-Mounted DCP Extinguisher 4.5 kg", "Activates automatically.", null],
  ["AUTO-6", "Automatic and trolley", "Automatic Ceiling-Mounted DCP Extinguisher 6 kg", "Activates automatically.", null],
  ["TRL-DCP-25", "Automatic and trolley", "DCP Trolley Fire Extinguisher 25 kg", "Wheeled unit for large areas.", null],
  ["TRL-DCP-50", "Automatic and trolley", "DCP Trolley Fire Extinguisher 50 kg", "Wheeled unit for large areas.", null],
  ["TRL-CO2-10", "Automatic and trolley", "CO2 Trolley Fire Extinguisher 10 kg", "Wheeled unit for electrical risks.", null],
  ["TRL-FOAM-25", "Automatic and trolley", "Foam Trolley Fire Extinguisher 25 L", "Wheeled unit for liquid fires.", null],
  ["TRL-FOAM-50", "Automatic and trolley", "Foam Trolley Fire Extinguisher 50 L", "Wheeled unit for liquid fires.", null],
  ["ACC-CAB-1", "Accessories", "Fire Extinguisher Cabinet, single", "Holds one extinguisher.", null],
  ["ACC-CAB-2", "Accessories", "Fire Extinguisher Cabinet, double", "Holds two extinguishers.", null],
  ["ACC-STAND", "Accessories", "Extinguisher Stand", "Red or silver.", null],
  ["ACC-MARINE", "Accessories", "Marine Bracket, round", "For extinguishers on vehicles and vessels.", null],
  ["ACC-HOOK-CO2", "Accessories", "Extinguisher Hook for CO2", "Wall hook.", null],
  ["ACC-HOOK-DCP", "Accessories", "Extinguisher Hook for DCP", "Wall hook.", null],
  ["ACC-BLANKET", "Accessories", "Fire Blanket", "For kitchens and small fires.", null],
  ["ACC-FAK", "Accessories", "First Aid Kit, 50 person", "Workplace first aid kit.", null],
  ["HR-M34", "Hose reels and cabinets", "Manual Fire Hose Reel, 3/4 inch, 25–30 m", "Manual operation.", null],
  ["HR-M1", "Hose reels and cabinets", "Manual Fire Hose Reel, 1 inch, 30 m", "Manual operation.", null],
  ["HR-A34", "Hose reels and cabinets", "Automatic Fire Hose Reel, 3/4 inch, 25–30 m", "Automatic operation.", null],
  ["HR-CAB", "Hose reels and cabinets", "Hose Reel Cabinet", "Wall cabinet for hose reels.", null],
  ["HYD-HOSE", "Hose and hydrant", "Fire Fighting Hose 2.5 inch × 30 m", "Approved type.", null],
  ["HYD-LV", "Hose and hydrant", "Landing Valve 2.5 inch", "Approved type.", null],
  ["SPR-UP", "Sprinklers", "Upright Fire Sprinkler", "Automatic sprinkler.", null],
  ["SPR-PEN", "Sprinklers", "Pendent Fire Sprinkler 1/2 inch", "Automatic sprinkler.", null],
  ["SPR-SW", "Sprinklers", "Sidewall Fire Sprinkler", "Automatic sprinkler.", null],
  ["SPR-CUP", "Sprinklers", "Pendent Double Plate Cup", "Cover for 1/2 inch sprinkler.", null],
  ["SPR-CC", "Sprinklers", "Concealed Sprinkler Cover", "Standard.", null],
  ["SPR-CC-V", "Sprinklers", "Concealed Sprinkler Cover, Viking type", "For Viking sprinklers.", null],
  ["ALM-SMK", "Fire alarm", "Conventional Smoke Detector", "For conventional alarm panels.", 30],
  ["ALM-HEAT", "Fire alarm", "Conventional Heat Detector", "For kitchens and dusty areas.", null],
  ["ALM-MCP", "Fire alarm", "Manual Call Point", "Indoor or weatherproof.", null],
  ["ALM-SND", "Fire alarm", "Alarm Sounder with Flash", "Indoor or weatherproof.", null],
  ["LGT-DL", "Emergency lighting", "Emergency Down Light, round", "Rechargeable backup.", null],
  ["LGT-EXIT", "Emergency lighting", "Emergency Exit Sign", "Ceiling, wall, side or hanging mount.", null],
  ["LGT-BULK", "Emergency lighting", "Bulkhead Emergency Light", "Wall mounted.", null],
  ["ACC-COVER", "Accessories", "Tarpaulin Cover for 50 kg DCP Trolley", "Weather protection.", null],
];

export const PRODUCTS: Product[] = rows.map(([id, group, name, spec, price]) => ({ id, group, name, spec, price, stock: false }));
export const PRODUCT_GROUPS = ["All", ...Array.from(new Set(PRODUCTS.map((p) => p.group)))];
