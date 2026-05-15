// ─── Demo Data: 45 Realistic Indian Retail Products ───
export const defaultCategories = [
  "Electronics", "Grocery", "Clothing", "Furniture",
  "Stationery", "Appliances", "Beauty", "Sports"
];

export const defaultSuppliers = [
  { id: 'sup-1', name: 'Vijay Electronics', contact: 'Vijay Kumar', email: 'vijay@vijayelectronics.in', phone: '+91 98765 43210', leadTime: 3 },
  { id: 'sup-2', name: 'Reliance Fresh Supply', contact: 'Anita Sharma', email: 'anita@reliancefresh.in', phone: '+91 98765 43211', leadTime: 1 },
  { id: 'sup-3', name: 'Raymond Wholesale', contact: 'Rajesh Patel', email: 'rajesh@raymondwholesale.in', phone: '+91 98765 43212', leadTime: 5 },
  { id: 'sup-4', name: 'Godrej Interio Direct', contact: 'Meera Iyer', email: 'meera@godrejinterio.in', phone: '+91 98765 43213', leadTime: 7 },
  { id: 'sup-5', name: 'Navneet Publications', contact: 'Suresh Joshi', email: 'suresh@navneet.in', phone: '+91 98765 43214', leadTime: 2 },
  { id: 'sup-6', name: 'Lakme Distributors', contact: 'Priya Singh', email: 'priya@lakmedist.in', phone: '+91 98765 43215', leadTime: 4 },
  { id: 'sup-7', name: 'Cosco Sports India', contact: 'Amit Verma', email: 'amit@coscosports.in', phone: '+91 98765 43216', leadTime: 6 },
  { id: 'sup-8', name: 'Havells India Ltd', contact: 'Deepak Gupta', email: 'deepak@havells.in', phone: '+91 98765 43217', leadTime: 3 },
];

function randomDate(daysBack) {
  return new Date(Date.now() - Math.random() * daysBack * 86400000).toISOString();
}

function generateHistory(productId, currentStock, count = 8) {
  const reasons = ['Purchase', 'Sale', 'Return', 'Damage', 'Correction', 'Transfer'];
  const entries = [];
  let balance = currentStock;
  for (let i = 0; i < count; i++) {
    const isIn = Math.random() > 0.45;
    const qty = Math.floor(Math.random() * 30) + 1;
    entries.push({
      id: `hist-${Math.random().toString(36).substr(2, 9)}`,
      productId,
      date: randomDate(90 - i * 10),
      type: isIn ? 'IN' : 'OUT',
      qtyChange: qty,
      reason: reasons[Math.floor(Math.random() * reasons.length)],
      runningBalance: balance,
    });
    balance = isIn ? balance - qty : balance + qty;
  }
  return entries.sort((a, b) => new Date(b.date) - new Date(a.date));
}

const productDefs = [
  // ── Electronics (6) ──
  { name: 'Samsung Galaxy M14 5G', sku: 'SKU-ELC-001', category: 'Electronics', brand: 'Samsung', costPrice: 11999, unitPrice: 14999, stock: 45, reorder: 15, supplier: 'sup-1', tags: ['Bestseller', 'Mobile'], unit: 'pcs', desc: '6.6-inch FHD+ display, 50MP triple camera, 6000mAh battery, 5G enabled smartphone.' },
  { name: 'boAt Rockerz 450 Headphone', sku: 'SKU-ELC-002', category: 'Electronics', brand: 'boAt', costPrice: 999, unitPrice: 1499, stock: 120, reorder: 30, supplier: 'sup-1', tags: ['Trending'], unit: 'pcs', desc: 'Wireless Bluetooth on-ear headphones with 40mm drivers and 15-hour battery life.' },
  { name: 'Redmi 27" FHD Monitor', sku: 'SKU-ELC-003', category: 'Electronics', brand: 'Redmi', costPrice: 10999, unitPrice: 13499, stock: 8, reorder: 10, supplier: 'sup-1', tags: ['New'], unit: 'pcs', desc: '27-inch Full HD IPS display with 75Hz refresh rate and low blue light.' },
  { name: 'Logitech MK275 Keyboard Mouse', sku: 'SKU-ELC-004', category: 'Electronics', brand: 'Logitech', costPrice: 1295, unitPrice: 1795, stock: 65, reorder: 20, supplier: 'sup-1', tags: ['Essentials'], unit: 'pcs', desc: 'Wireless keyboard and mouse combo with spill-resistant design and media keys.' },
  { name: 'SanDisk 128GB Pen Drive', sku: 'SKU-ELC-005', category: 'Electronics', brand: 'SanDisk', costPrice: 549, unitPrice: 799, stock: 200, reorder: 50, supplier: 'sup-1', tags: ['Essentials', 'Bestseller'], unit: 'pcs', desc: 'Ultra Flair USB 3.0 flash drive with metal casing and 150MB/s read speed.' },
  { name: 'Sony WF-C500 Earbuds', sku: 'SKU-ELC-006', category: 'Electronics', brand: 'Sony', costPrice: 3990, unitPrice: 5990, stock: 0, reorder: 15, supplier: 'sup-1', tags: ['Premium'], unit: 'pcs', desc: 'True wireless earbuds with DSEE sound enhancement and IPX4 water resistance.' },

  // ── Grocery (8) ──
  { name: 'Tata Gold Tea 500g', sku: 'SKU-GRC-001', category: 'Grocery', brand: 'Tata', costPrice: 215, unitPrice: 275, stock: 300, reorder: 100, supplier: 'sup-2', tags: ['Essentials'], unit: 'pcs', desc: 'Premium Assam tea blend with rich aroma and golden color. 500g pack.' },
  { name: 'Fortune Sunflower Oil 5L', sku: 'SKU-GRC-002', category: 'Grocery', brand: 'Fortune', costPrice: 650, unitPrice: 799, stock: 80, reorder: 30, supplier: 'sup-2', tags: ['Essentials', 'Bestseller'], unit: 'pcs', desc: 'Refined sunflower oil rich in Vitamin E. 5-litre jar for family use.' },
  { name: 'India Gate Basmati Rice 5kg', sku: 'SKU-GRC-003', category: 'Grocery', brand: 'India Gate', costPrice: 420, unitPrice: 549, stock: 150, reorder: 50, supplier: 'sup-2', tags: ['Essentials'], unit: 'pcs', desc: 'Premium aged basmati rice with extra-long grains. Ideal for biryani and pulao.' },
  { name: 'Aashirvaad Atta 10kg', sku: 'SKU-GRC-004', category: 'Grocery', brand: 'Aashirvaad', costPrice: 380, unitPrice: 475, stock: 5, reorder: 40, supplier: 'sup-2', tags: ['Essentials'], unit: 'pcs', desc: 'Whole wheat flour made from select grains. Produces soft rotis every time.' },
  { name: 'Amul Butter 500g', sku: 'SKU-GRC-005', category: 'Grocery', brand: 'Amul', costPrice: 245, unitPrice: 290, stock: 60, reorder: 25, supplier: 'sup-2', tags: ['Essentials'], unit: 'pcs', desc: 'Pasteurized butter made from fresh cream. 500g carton pack.' },
  { name: 'Maggi 2-Minute Noodles 12pk', sku: 'SKU-GRC-006', category: 'Grocery', brand: 'Nestle', costPrice: 144, unitPrice: 180, stock: 400, reorder: 100, supplier: 'sup-2', tags: ['Bestseller'], unit: 'pcs', desc: 'Instant noodles pack of 12. India\'s favourite quick meal.' },
  { name: 'Nescafe Classic Coffee 200g', sku: 'SKU-GRC-007', category: 'Grocery', brand: 'Nestle', costPrice: 350, unitPrice: 450, stock: 90, reorder: 25, supplier: 'sup-2', tags: ['Trending'], unit: 'pcs', desc: '100% pure instant coffee. Rich aroma and smooth taste. 200g jar.' },
  { name: 'Parle-G Gold Biscuits 1kg', sku: 'SKU-GRC-008', category: 'Grocery', brand: 'Parle', costPrice: 85, unitPrice: 110, stock: 500, reorder: 150, supplier: 'sup-2', tags: ['Essentials'], unit: 'pcs', desc: 'Premium glucose biscuits with extra milk and wheat. Family value pack.' },

  // ── Clothing (6) ──
  { name: 'Allen Solly Formal Shirt', sku: 'SKU-CLT-001', category: 'Clothing', brand: 'Allen Solly', costPrice: 899, unitPrice: 1299, stock: 55, reorder: 15, supplier: 'sup-3', tags: ['Business'], unit: 'pcs', desc: 'Slim-fit cotton formal shirt in solid white. Available in S, M, L, XL.' },
  { name: 'Levi\'s 511 Slim Jeans', sku: 'SKU-CLT-002', category: 'Clothing', brand: 'Levi\'s', costPrice: 1800, unitPrice: 2799, stock: 35, reorder: 10, supplier: 'sup-3', tags: ['Premium', 'Bestseller'], unit: 'pcs', desc: 'Classic slim-fit jeans in dark indigo wash. Stretchable denim for comfort.' },
  { name: 'Nike Dri-FIT T-Shirt', sku: 'SKU-CLT-003', category: 'Clothing', brand: 'Nike', costPrice: 1200, unitPrice: 1795, stock: 0, reorder: 20, supplier: 'sup-3', tags: ['Sports', 'New'], unit: 'pcs', desc: 'Moisture-wicking training t-shirt with breathable mesh panels.' },
  { name: 'Peter England Trousers', sku: 'SKU-CLT-004', category: 'Clothing', brand: 'Peter England', costPrice: 999, unitPrice: 1499, stock: 42, reorder: 12, supplier: 'sup-3', tags: ['Business'], unit: 'pcs', desc: 'Slim-fit formal trousers in navy blue. Wrinkle-resistant fabric.' },
  { name: 'Biba Anarkali Kurti', sku: 'SKU-CLT-005', category: 'Clothing', brand: 'Biba', costPrice: 750, unitPrice: 1199, stock: 28, reorder: 10, supplier: 'sup-3', tags: ['Ethnic', 'Bestseller'], unit: 'pcs', desc: 'Floral printed Anarkali kurti in cotton. Festive collection piece.' },
  { name: 'Wildcraft Rain Jacket', sku: 'SKU-CLT-006', category: 'Clothing', brand: 'Wildcraft', costPrice: 1500, unitPrice: 2299, stock: 18, reorder: 8, supplier: 'sup-3', tags: ['Seasonal'], unit: 'pcs', desc: 'Waterproof hooded rain jacket with sealed seams and adjustable cuffs.' },

  // ── Furniture (5) ──
  { name: 'Nilkamal Executive Chair', sku: 'SKU-FRN-001', category: 'Furniture', brand: 'Nilkamal', costPrice: 5500, unitPrice: 7999, stock: 12, reorder: 5, supplier: 'sup-4', tags: ['Office'], unit: 'pcs', desc: 'High-back executive office chair with lumbar support and armrests.' },
  { name: 'Urban Ladder Bookshelf', sku: 'SKU-FRN-002', category: 'Furniture', brand: 'Urban Ladder', costPrice: 8500, unitPrice: 12999, stock: 3, reorder: 5, supplier: 'sup-4', tags: ['Premium', 'New'], unit: 'pcs', desc: 'Sheesham wood bookshelf with 5 open shelves. Natural teak finish.' },
  { name: 'Godrej Interio Study Table', sku: 'SKU-FRN-003', category: 'Furniture', brand: 'Godrej', costPrice: 6000, unitPrice: 8999, stock: 7, reorder: 3, supplier: 'sup-4', tags: ['Student'], unit: 'pcs', desc: 'Engineered wood study table with drawer and cable management system.' },
  { name: 'Durian Recliner Sofa', sku: 'SKU-FRN-004', category: 'Furniture', brand: 'Durian', costPrice: 22000, unitPrice: 32999, stock: 2, reorder: 2, supplier: 'sup-4', tags: ['Premium'], unit: 'pcs', desc: 'Single-seater leatherette recliner with cup holder and side pocket.' },
  { name: 'HomeTown Coffee Table', sku: 'SKU-FRN-005', category: 'Furniture', brand: 'HomeTown', costPrice: 3500, unitPrice: 5499, stock: 9, reorder: 4, supplier: 'sup-4', tags: ['Living Room'], unit: 'pcs', desc: 'Rectangular glass-top coffee table with walnut finish wooden legs.' },

  // ── Stationery (5) ──
  { name: 'Classmate Long Notebook 6pk', sku: 'SKU-STN-001', category: 'Stationery', brand: 'Classmate', costPrice: 180, unitPrice: 240, stock: 350, reorder: 100, supplier: 'sup-5', tags: ['Student', 'Essentials'], unit: 'pcs', desc: 'Single-ruled long notebooks. 172 pages each. Pack of 6.' },
  { name: 'Cello Butterflow Pen 10pk', sku: 'SKU-STN-002', category: 'Stationery', brand: 'Cello', costPrice: 60, unitPrice: 90, stock: 600, reorder: 200, supplier: 'sup-5', tags: ['Essentials'], unit: 'pcs', desc: 'Blue ballpoint pens with German-tip technology. Ultra-smooth writing.' },
  { name: 'Faber-Castell Color Pencils 24', sku: 'SKU-STN-003', category: 'Stationery', brand: 'Faber-Castell', costPrice: 160, unitPrice: 220, stock: 85, reorder: 30, supplier: 'sup-5', tags: ['Art'], unit: 'pcs', desc: 'Premium quality color pencils with break-resistant leads. 24 shades.' },
  { name: 'Camlin Geometry Box', sku: 'SKU-STN-004', category: 'Stationery', brand: 'Camlin', costPrice: 95, unitPrice: 140, stock: 12, reorder: 25, supplier: 'sup-5', tags: ['Student'], unit: 'pcs', desc: 'Complete geometry instrument set with compass, divider, protractor, and rulers.' },
  { name: 'Navneet Drawing Book A3', sku: 'SKU-STN-005', category: 'Stationery', brand: 'Navneet', costPrice: 45, unitPrice: 70, stock: 200, reorder: 60, supplier: 'sup-5', tags: ['Art', 'Student'], unit: 'pcs', desc: 'A3 size drawing book with 36 pages. Thick cartridge paper.' },

  // ── Appliances (5) ──
  { name: 'Prestige Induction Cooktop', sku: 'SKU-APL-001', category: 'Appliances', brand: 'Prestige', costPrice: 2200, unitPrice: 3199, stock: 25, reorder: 8, supplier: 'sup-8', tags: ['Kitchen', 'Bestseller'], unit: 'pcs', desc: '1600W induction cooktop with auto-cook presets and anti-magnetic wall technology.' },
  { name: 'Bajaj Mixer Grinder 750W', sku: 'SKU-APL-002', category: 'Appliances', brand: 'Bajaj', costPrice: 2800, unitPrice: 3999, stock: 15, reorder: 5, supplier: 'sup-8', tags: ['Kitchen'], unit: 'pcs', desc: '750W mixer grinder with 3 stainless steel jars. Overload protection.' },
  { name: 'Havells Instanio Water Heater', sku: 'SKU-APL-003', category: 'Appliances', brand: 'Havells', costPrice: 5500, unitPrice: 7999, stock: 4, reorder: 5, supplier: 'sup-8', tags: ['Seasonal'], unit: 'pcs', desc: '15-litre storage water heater with glass-coated tank and LED indicator.' },
  { name: 'Philips Air Fryer HD9252', sku: 'SKU-APL-004', category: 'Appliances', brand: 'Philips', costPrice: 6500, unitPrice: 9999, stock: 0, reorder: 4, supplier: 'sup-8', tags: ['Premium', 'Trending'], unit: 'pcs', desc: '4.1L air fryer with Rapid Air technology. 90% less fat cooking.' },
  { name: 'Orient Electric Ceiling Fan', sku: 'SKU-APL-005', category: 'Appliances', brand: 'Orient', costPrice: 1800, unitPrice: 2599, stock: 30, reorder: 10, supplier: 'sup-8', tags: ['Essentials'], unit: 'pcs', desc: '1200mm aerodynamic blade design ceiling fan. Energy-efficient BLDC motor.' },

  // ── Beauty (5) ──
  { name: 'Lakme Absolute Foundation', sku: 'SKU-BTY-001', category: 'Beauty', brand: 'Lakme', costPrice: 550, unitPrice: 799, stock: 40, reorder: 15, supplier: 'sup-6', tags: ['Premium'], unit: 'pcs', desc: 'Mousse foundation with full coverage and SPF 8. Matte finish.' },
  { name: 'Himalaya Neem Face Wash 200ml', sku: 'SKU-BTY-002', category: 'Beauty', brand: 'Himalaya', costPrice: 140, unitPrice: 199, stock: 100, reorder: 30, supplier: 'sup-6', tags: ['Essentials', 'Bestseller'], unit: 'pcs', desc: 'Soap-free herbal face wash with neem and turmeric. Prevents pimples.' },
  { name: 'Biotique Bio Morning Nectar', sku: 'SKU-BTY-003', category: 'Beauty', brand: 'Biotique', costPrice: 180, unitPrice: 249, stock: 55, reorder: 20, supplier: 'sup-6', tags: ['Organic'], unit: 'pcs', desc: 'Brightening flawless skin lotion with SPF 30. 120ml bottle.' },
  { name: 'Maybelline Colossal Kajal', sku: 'SKU-BTY-004', category: 'Beauty', brand: 'Maybelline', costPrice: 175, unitPrice: 275, stock: 75, reorder: 25, supplier: 'sup-6', tags: ['Bestseller'], unit: 'pcs', desc: 'Smudge-proof waterproof kajal. 24-hour lasting intense black.' },
  { name: 'Nivea Body Lotion 400ml', sku: 'SKU-BTY-005', category: 'Beauty', brand: 'Nivea', costPrice: 260, unitPrice: 375, stock: 65, reorder: 20, supplier: 'sup-6', tags: ['Essentials'], unit: 'pcs', desc: 'Nourishing body milk with deep moisture serum. For dry skin.' },

  // ── Sports (5) ──
  { name: 'Cosco Cricket Bat Kashmir', sku: 'SKU-SPR-001', category: 'Sports', brand: 'Cosco', costPrice: 1200, unitPrice: 1899, stock: 20, reorder: 8, supplier: 'sup-7', tags: ['Cricket'], unit: 'pcs', desc: 'Kashmir willow cricket bat with full cane handle. Tournament grade.' },
  { name: 'Nivia Storm Football Size 5', sku: 'SKU-SPR-002', category: 'Sports', brand: 'Nivia', costPrice: 450, unitPrice: 699, stock: 35, reorder: 10, supplier: 'sup-7', tags: ['Football'], unit: 'pcs', desc: 'Machine-stitched PVC football. Official size and weight. Ideal for training.' },
  { name: 'Yonex Badminton Racket GR303', sku: 'SKU-SPR-003', category: 'Sports', brand: 'Yonex', costPrice: 350, unitPrice: 549, stock: 50, reorder: 15, supplier: 'sup-7', tags: ['Badminton', 'Bestseller'], unit: 'pcs', desc: 'Steel shaft badminton racket with head cover. Suitable for beginners.' },
  { name: 'Strauss Yoga Mat 6mm', sku: 'SKU-SPR-004', category: 'Sports', brand: 'Strauss', costPrice: 400, unitPrice: 649, stock: 0, reorder: 12, supplier: 'sup-7', tags: ['Fitness', 'Trending'], unit: 'pcs', desc: 'Anti-skid EVA yoga mat with carrying strap. 6mm thickness for joint comfort.' },
  { name: 'SG Cricket Ball Leather', sku: 'SKU-SPR-005', category: 'Sports', brand: 'SG', costPrice: 280, unitPrice: 450, stock: 90, reorder: 25, supplier: 'sup-7', tags: ['Cricket'], unit: 'pcs', desc: 'Four-piece hand-stitched leather cricket ball. Match quality. Red color.' },
];

export function generateDemoData() {
  const products = productDefs.map((p, i) => {
    const id = `PRD-${String(i + 1).padStart(4, '0')}`;
    return {
      id,
      name: p.name,
      sku: p.sku,
      category: p.category,
      brand: p.brand,
      description: p.desc,
      costPrice: p.costPrice,
      unitPrice: p.unitPrice,
      taxPercent: p.category === 'Grocery' ? 5 : p.category === 'Electronics' ? 18 : 12,
      stockQuantity: p.stock,
      reorderLevel: p.reorder,
      maxStockLevel: Math.max(p.stock * 5, 100),
      unit: p.unit,
      supplier: p.supplier,
      tags: p.tags,
      imageUrl: `https://picsum.photos/seed/${p.sku}/400/300`,
      notes: '',
      dateAdded: randomDate(180),
    };
  });

  const history = [];
  products.forEach(prod => {
    const h = generateHistory(prod.id, prod.stockQuantity);
    history.push(...h);
  });

  return { products, history };
}

export const DATA_VERSION = 3;
