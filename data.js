const NEEDS = {
  storage: { label: 'Big Storage' },
  battery: { label: 'Long Battery and low power use' },
  performance: { label: 'Strong performance' },
  screen: { label: 'Great display' },
  light: { label: 'Light and portable' }
};

const DEVICES = {
  phone: {
    name: 'SMARTPHONE',
    needs: ['storage', 'battery', 'performance', 'screen'],
    specLabels: ['PROCESSOR(CHIPS)', 'RAM / STORAGE', 'SCREEN', 'BATTERY'],
    budgets: [
      { id:'b1', label:'RM 1500 BELOW', note:'Entry-Level', min:0, max:1500 },
      { id:'b2', label:'RM 1500 - RM 3000', note:'Mid-Range', min:1500, max:3000 },
      { id:'b3', label:'RM 3000 - RM 5000', note:'Upper Mid-Range', min:3000, max:5000 },
      { id:'b4', label:'RM 5000 Above', note:'Flagship', min:5000, max:Infinity }
    ]
  },
  tablet: {
    name: 'TABLET',
    needs: ['storage', 'battery', 'performance', 'screen'],
    specLabels: ['PROCESSOR(CHIPS)', 'RAM / STORAGE', 'SCREEN', 'BATTERY'],
    budgets: [
      { id:'b1', label:'RM 1200 BELOW', note:'Entry-Level', min:0, max:1200 },
      { id:'b2', label:'RM 1200 - RM 2500', note:'Mid-Range', min:1200, max:2500 },
      { id:'b3', label:'RM 2500 - RM 4500', note:'Upper Mid-Range', min:2500, max:4500 },
      { id:'b4', label:'RM 4500 Above', note:'Flagship', min:4500, max:Infinity }
    ]
  },
  laptop: {
    name: 'LAPTOP',
    needs: ['storage', 'battery', 'performance', 'screen', 'light'],
    specLabels: ['PROCESSOR(CPU)', 'RAM / STORAGE', 'SCREEN', 'BATTERY / WEIGHT'],
    budgets: [
      { id:'b1', label:'RM 2500 BELOW', note:'Entry-Level', min:0, max:2500 },
      { id:'b2', label:'RM 2500 - RM 4000', note:'Mid-Range', min:2500, max:4000 },
      { id:'b3', label:'RM 4000 - RM 6500', note:'Upper Mid-Range', min:4000, max:6500 },
      { id:'b4', label:'RM 6500 Above', note:'Flagship', min:6500, max:Infinity }
    ]
  }
};

function P(type, name, price, specs, metrics, source) {
  return {
    type, name, price, specs, metrics,
    source,
    verifiedOn: '2026-11-28',
    score: 0,
    traits: {}
  };
}

const PRODUCTS = [
  P('phone', 'Samsung Galaxy A07 5G (8GB/256GB)', 949,
    ['Octa-core 2.4GHz / 2.0GHz', '8GB / 256GB', '6.7-inch LCD, 120Hz, HD+', '6000mAh'],
    { storageGB:256, battery:4, performance:1, screen:2, weightKg:0.199 },
    'https://www.samsung.com/my/smartphones/galaxy-a/galaxy-a07-5g-black-256gb-sm-a076bzkdxme/'),
  P('phone', 'Samsung Galaxy A57 5G (12GB/512GB)', 2899,
    ['Exynos 1680', '12GB / 512GB', '6.7-inch FHD+ Super AMOLED+, 120Hz', '5000mAh'],
    { storageGB:512, battery:4, performance:3, screen:4, weightKg:0.19 },
    'https://www.samsung.com/my/smartphones/galaxy-a57/buy/'),
  P('phone', 'HONOR X9d 5G (12GB/256GB)', 1699,
    ['Snapdragon 6 Gen 4', '12GB / 256GB', '6.79-inch OLED, 120Hz, 2640 x 1200', '8300mAh; IP66/IP68/IP69/IP69K'],
    { storageGB:256, battery:5, performance:2, screen:4, weightKg:0.193 },
    'https://www.honor.com/my/phones/honor-x9d/buy/'),
  P('phone', 'Xiaomi 17 (12GB/256GB)', 3499,
    ['Snapdragon 8 Elite Gen 5', '12GB / 256GB', '6.3-inch OLED, 1-120Hz, 2656 x 1220', '6330mAh'],
    { storageGB:256, battery:4, performance:5, screen:5, weightKg:0.191 },
    'https://www.mi.com/my/product/xiaomi-17/specs/'),
  P('phone', 'vivo X300 Pro (12GB/256GB)', 4299,
    ['MediaTek Dimensity 9500', '12GB / 256GB', '6.78-inch AMOLED, 1-120Hz, 2800 x 1260', '6510mAh; 90W charging; IP68/IP69'],
    { storageGB:256, battery:4, performance:5, screen:5, weightKg:0.226 },
    'https://shop.vivo.com/my/product/2555?from=X300+Series+%28Desktop%29'),
  P('phone', 'Apple iPhone 17 (256GB)', 4299,
    ['Apple A19', '8GB / 256GB', '6.3-inch OLED, ProMotion up to 120Hz', 'Video playback up to 30 hours; IP68'],
    { storageGB:256, battery:4, performance:5, screen:5, weightKg:0.177 },
    'https://www.apple.com/my/shop/buy-iphone/iphone-17'),
  P('phone', 'Xiaomi 17 Ultra (16GB/512GB)', 5499,
    ['Snapdragon 8 Elite Gen 5', '16GB / 512GB', '6.9-inch OLED, 1-120Hz', '6000mAh'],
    { storageGB:512, battery:4, performance:5, screen:5, weightKg:0.22 },
    'https://www.mi.com/my/compare/?compare_id=513'),
  P('phone', 'Samsung Galaxy S26 Ultra (12GB/512GB)', 6799,
    ['Snapdragon 8 Elite Gen 5 for Galaxy', '12GB / 512GB', '6.9-inch Dynamic AMOLED 2X, 120Hz', '5000mAh'],
    { storageGB:512, battery:4, performance:5, screen:5, weightKg:0.22 },
    'https://www.samsung.com/my/smartphones/galaxy-s26/specs/'),


  P('tablet', 'Xiaomi Redmi Pad 2 4G (4GB/128GB)', 899,
    ['MediaTek Helio G100-Ultra', '4GB / 128GB', '11-inch LCD, 90Hz, 2560 x 1600', '9000mAh'],
    { storageGB:128, battery:5, performance:2, screen:3, weightKg:0.51 },
    'https://www.mi.com/my/store/'),
  P('tablet', 'Xiaomi Redmi Pad 2 Pro (8GB/256GB)', 1599,
    ['Snapdragon 7s Gen 4', '8GB / 256GB', '12.1-inch LCD, 120Hz, 2560 x 1600', '12000mAh'],
    { storageGB:256, battery:5, performance:3, screen:4, weightKg:0.61 },
    'https://www.mi.com/my/product/redmi-pad-2-pro/specs/'),
  P('tablet', 'Apple iPad (A16, 128GB, Wi-Fi)', 2049,
    ['Apple A16', 'RAM not listed / 128GB', '11-inch Liquid Retina LCD, 2360 x 1640', 'Up to 10 hours web/video use'],
    { storageGB:128, battery:3, performance:3, screen:3, weightKg:0.477 },
    'https://www.apple.com/my/shop/buy-ipad/ipad'),
  P('tablet', 'Apple iPad Air 11-inch (M4, 128GB, Wi-Fi)', 2799,
    ['Apple M4', 'RAM not listed / 128GB', '11-inch Liquid Retina, 2360 x 1640', 'Up to 10 hours web/video use'],
    { storageGB:128, battery:3, performance:5, screen:4, weightKg:0.46 },
    'https://www.apple.com/my/newsroom/2026/03/apple-introduces-the-new-ipad-air-powered-by-m4/'),
  P('tablet', 'Xiaomi Pad 8 (8GB/128GB)', 1699,
    ['Snapdragon 8s Gen 4', '8GB / 128GB', '11.2-inch LCD, 144Hz, 3200 x 2136', '9200mAh; 45W charging'],
    { storageGB:128, battery:5, performance:4, screen:4, weightKg:0.485 },
    'https://www.mi.com/my/support/terms/xiaomi-17-series/'),
  P('tablet', 'Samsung Galaxy Tab S11 (12GB/256GB, Wi-Fi)', 4199,
    ['MediaTek Dimensity 9400+', '12GB / 256GB', '11-inch Dynamic AMOLED 2X, 120Hz, 2560 x 1600', '8400mAh; S Pen included'],
    { storageGB:256, battery:4, performance:5, screen:5, weightKg:0.469 },
    'https://www.samsung.com/my/tablets/galaxy-tab-s/galaxy-tab-s11-gray-256gb-sm-x730nzahxme/'),
  P('tablet', 'Apple iPad Pro 11-inch (M5, 256GB, Wi-Fi)', 5499,
    ['Apple M5', '12GB / 256GB', '11-inch Ultra Retina XDR OLED, ProMotion', 'Up to 10 hours web/video use'],
    { storageGB:256, battery:3, performance:5, screen:5, weightKg:0.44 },
    'https://www.apple.com/my/shop/buy-ipad/ipad-pro'),


  P('laptop', 'ASUS Vivobook S14 (Snapdragon X, 16GB/512GB)', 4299,
    ['Qualcomm Snapdragon X X1-26-100', '16GB / 512GB SSD', '14-inch FHD+ OLED', '50Wh; 1.08kg'],
    { storageGB:512, battery:3, performance:3, screen:4, weightKg:1.08 },
    'https://www.asus.com/my/news/asus-zenbook-14-vivobook-s14-and-s16-combine-everyday-ai-performance-with-refined-portability/'),
  P('laptop', 'Lenovo IdeaPad Slim 5 16 (Ryzen 7 8845HS)', 4099,
    ['AMD Ryzen 7 8845HS', '16GB / 512GB SSD', '16-inch OLED, 2880 x 1800, 60Hz', 'Battery life varies by use; configuration weight varies'],
    { storageGB:512, battery:3, performance:4, screen:5, weightKg:1.9 },
    'https://promotions.lenovo.com/uploads/market/q125-dg-brochure-cny-online.pdf'),
  P('laptop', 'ASUS Zenbook UX3480 (Snapdragon X, 16GB/512GB)', 4599,
    ['Qualcomm Snapdragon X X1-26-100', '16GB / 512GB SSD', '14-inch FHD+ OLED touchscreen', '50Wh battery; weight depends on exact regional SKU'],
    { storageGB:512, battery:3, performance:3, screen:4, weightKg:1.1 },
    'https://shop.asus.com/my/asus-zenbook-14-oled-ux3480-design-your-colour-cnf.html'),
  P('laptop', 'Apple MacBook Air 13-inch (M5, 16GB/512GB)', 4699,
    ['Apple M5, 10-core CPU', '16GB / 512GB SSD', '13.6-inch Liquid Retina display', 'Up to 18 hours video streaming; 1.23kg'],
    { storageGB:512, battery:4, performance:4, screen:4, weightKg:1.23 },
    'https://www.apple.com/my/newsroom/2026/03/apple-introduces-the-new-macbook-air-with-m5/'),
  P('laptop', 'Apple MacBook Pro 14-inch (M5)', 8299,
    ['Apple M5', '16GB / 1TB SSD', '14.2-inch Liquid Retina XDR, ProMotion', 'Up to 24 hours video streaming; approx. 1.55kg'],
    { storageGB:1024, battery:5, performance:5, screen:5, weightKg:1.55 },
    'https://www.apple.com/my/shop/buy-mac/macbook-pro/')
];


const RAW = {
  storage: p => p.metrics.storageGB,
  battery: p => p.metrics.battery,
  performance: p => p.metrics.performance,
  screen: p => p.metrics.screen,
  light: p => -p.metrics.weightKg
};

['phone', 'tablet', 'laptop'].forEach(type => {
  const group = PRODUCTS.filter(p => p.type === type);
  DEVICES[type].needs.forEach(need => {
    const values = group.map(p => RAW[need](p));
    const min = Math.min(...values);
    const max = Math.max(...values);
    group.forEach((product, index) => {
      product.traits[need] = max === min
        ? 50
        : Math.round(((values[index] - min) / (max - min)) * 100);
    });
  });
});
