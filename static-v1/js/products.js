/* ============================================================
   PRODUCTS — SAMPLE ENTRIES. Replace with your real products.
   - category: one of lamps, side-lamps, jhumars, jhalar-lights, table-pots, clay-decor
   - images:   slot names; put files in images/ as <name>.webp (or .jpg/.png)
   - price:    number in ₹, or null to show "Price on request"
   - tags:     add "festive" to show it in the Festive Collection
   ============================================================ */
window.PRODUCTS = [
  { id: 'jhumar-1', category: 'jhumars', name: 'Crystal Tier Jhumar', material: 'Crystal & Brass', size: '24 in dia', price: null, tags: ['festive'], desc: 'Three tiers of cut crystal drops on a brass frame.' },
  { id: 'jhumar-2', category: 'jhumars', name: 'Brass Lantern Jhumar', material: 'Brass', size: '18 in dia', price: null, tags: [], desc: 'Hand-finished brass with candle-style bulbs.' },
  { id: 'jhumar-3', category: 'jhumars', name: 'Modern Ring Jhumar', material: 'Metal & Acrylic', size: '30 in dia', price: null, tags: [], desc: 'Clean LED rings for contemporary interiors.' },
  { id: 'jhumar-4', category: 'jhumars', name: 'Mughal Glass Jhumar', material: 'Glass & Brass', size: '22 in dia', price: null, tags: ['festive'], desc: 'Coloured glass panels with classic detailing.' },

  { id: 'lamp-1', category: 'lamps', name: 'Linen Drum Table Lamp', material: 'Wood & Linen', size: '22 in tall', price: null, tags: [], desc: 'Turned wooden base with a soft linen shade.' },
  { id: 'lamp-2', category: 'lamps', name: 'Brass Arc Floor Lamp', material: 'Brass', size: '64 in tall', price: null, tags: [], desc: 'Tall arc that reaches over a sofa or reading chair.' },
  { id: 'lamp-3', category: 'lamps', name: 'Ceramic Gourd Lamp', material: 'Ceramic & Fabric', size: '20 in tall', price: null, tags: [], desc: 'Glazed ceramic base in a rounded gourd shape.' },
  { id: 'lamp-4', category: 'lamps', name: 'Rattan Tripod Lamp', material: 'Rattan & Wood', size: '58 in tall', price: null, tags: [], desc: 'Woven shade on a three-leg wooden stand.' },

  { id: 'side-1', category: 'side-lamps', name: 'Mini Mushroom Lamp', material: 'Metal', size: '12 in tall', price: null, tags: [], desc: 'Compact bedside lamp with a domed top.' },
  { id: 'side-2', category: 'side-lamps', name: 'Terracotta Side Lamp', material: 'Terracotta & Cotton', size: '16 in tall', price: null, tags: [], desc: 'Handmade clay base with a cotton shade.' },
  { id: 'side-3', category: 'side-lamps', name: 'Brass Wall Sconce', material: 'Brass & Glass', size: '10 in', price: null, tags: [], desc: 'Wall-mounted light for bedsides and passages.' },
  { id: 'side-4', category: 'side-lamps', name: 'Marble Base Lamp', material: 'Marble & Linen', size: '18 in tall', price: null, tags: [], desc: 'Heavy marble base, warm diffused light.' },

  { id: 'jhalar-1', category: 'jhalar-lights', name: 'Golden Fringe Jhalar', material: 'Copper Wire LED', size: '3 m', price: null, tags: ['festive'], desc: 'Curtain of warm-white drops for doors and balconies.' },
  { id: 'jhalar-2', category: 'jhalar-lights', name: 'Multicolour Jhalar', material: 'PVC LED', size: '5 m', price: null, tags: ['festive'], desc: 'Classic multicolour festive string with modes.' },
  { id: 'jhalar-3', category: 'jhalar-lights', name: 'Star Curtain Lights', material: 'Copper Wire LED', size: '2.5 m', price: null, tags: ['festive'], desc: 'Hanging star strands for windows and mandaps.' },
  { id: 'jhalar-4', category: 'jhalar-lights', name: 'Pearl Drop Jhalar', material: 'Acrylic LED', size: '4 m', price: null, tags: ['festive'], desc: 'Pearl-style drops that catch the light.' },

  { id: 'pot-1', category: 'table-pots', name: 'Ribbed Ceramic Pot', material: 'Ceramic', size: '8 in', price: null, tags: [], desc: 'Matte ribbed planter for desks and side tables.' },
  { id: 'pot-2', category: 'table-pots', name: 'Hammered Brass Planter', material: 'Brass', size: '10 in', price: null, tags: ['festive'], desc: 'Hand-hammered brass with a warm shine.' },
  { id: 'pot-3', category: 'table-pots', name: 'Speckled Stoneware Pot', material: 'Stoneware', size: '6 in', price: null, tags: [], desc: 'Speckled glaze, drainage hole and saucer.' },
  { id: 'pot-4', category: 'table-pots', name: 'Black Metal Stand Pot', material: 'Iron', size: '24 in tall', price: null, tags: [], desc: 'Planter on a slim stand for floor corners.' },

  { id: 'clay-1', category: 'clay-decor', name: 'Hand-painted Diya Set', material: 'Terracotta', size: 'Set of 12', price: null, tags: ['festive'], desc: 'Painted clay diyas for Diwali and pooja.' },
  { id: 'clay-2', category: 'clay-decor', name: 'Terracotta Floor Vase', material: 'Terracotta', size: '24 in tall', price: null, tags: [], desc: 'Tall wheel-thrown vase with carved bands.' },
  { id: 'clay-3', category: 'clay-decor', name: 'Clay Urli Bowl', material: 'Terracotta', size: '14 in dia', price: null, tags: ['festive'], desc: 'Wide bowl for floating flowers and candles.' },
  { id: 'clay-4', category: 'clay-decor', name: 'Clay Wall Bells', material: 'Terracotta', size: 'Set of 5', price: null, tags: [], desc: 'Hanging clay bells for balconies and entrances.' },
];
// Default image names: <id>-1, <id>-2 … (e.g. jhumar-1-1.webp). Override with images: ['a', 'b'].
PRODUCTS.forEach(p => { p.images ||= [p.id + '-1', p.id + '-2']; });
