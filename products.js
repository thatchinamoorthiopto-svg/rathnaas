// Complete product database for Rathnaa's Sweets & Snacks - 40+ Products
const products = [
    // KANJI MIXES (2)
    { id: "kanji_001", name: "Karuppu Kavuni Kanji Mix", name_tamil: "கருப்பு கவுனி கஞ்சி மிக்ஸ்", category: "kanji_mixes", price: 180, mrp: 200, unit: "250g", badges: ["No Sugar", "No Preservatives"], image: "karuppu_kavuni.jpg", description: "Traditional black rice kanji mix. Rich in antioxidants and iron.", stock: 50, isVegetarian: true },
    { id: "kanji_002", name: "HorseGram Kanji Mix", name_tamil: "கொள்ளு கஞ்சி மிக்ஸ்", category: "kanji_mixes", price: 160, mrp: 180, unit: "250g", badges: ["No Sugar", "No Preservatives"], image: "kollu_kanji.jpg", description: "Protein-rich horse gram kanji. Excellent for weight management.", stock: 45, isVegetarian: true },
    
    // PONGAL & TIFFIN MIXES (2)
    { id: "pongal_001", name: "Millet Pongal Mix", name_tamil: "சிறுதானிய பொங்கல் மிக்ஸ்", category: "pongal_mixes", price: 220, mrp: 250, unit: "500g", badges: ["No Sugar", "No Preservatives"], image: "millet_pongal.jpg", description: "Healthy millet pongal mix. Easy to cook.", stock: 35, isVegetarian: true },
    { id: "idli_001", name: "Millet Idli Dosa Mix", name_tamil: "சிறுதானிய இட்லி தோசை மிக்ஸ்", category: "tiffin_mixes", price: 190, mrp: 210, unit: "500g", badges: ["100% Home Made"], image: "millet_idli.jpg", description: "Soft millet idli and crispy dosa mix.", stock: 40, isVegetarian: true },
    
    // RICE & IDLI POWDERS (4)
    { id: "powder_001", name: "Pirandai Powder", name_tamil: "பிரண்டை சாதப்பொடி", category: "rice_powders", price: 140, mrp: 160, unit: "200g", badges: ["100% Home Made"], image: "pirandai_powder.jpg", description: "Medicinal pirandai powder. Good for joint health.", stock: 30, isVegetarian: true },
    { id: "powder_002", name: "Ellu / Sesame Powder", name_tamil: "எள்ளு சாதப்பொடி", category: "rice_powders", price: 150, mrp: 170, unit: "200g", badges: ["100% Home Made"], image: "sesame_powder.jpg", description: "Calcium-rich sesame powder.", stock: 35, isVegetarian: true },
    { id: "powder_003", name: "Karuveppilai / Curry Leaf Powder", name_tamil: "கருவேப்பிலை சாதப்பொடி", category: "rice_powders", price: 140, mrp: 160, unit: "200g", badges: ["100% Home Made"], image: "curry_leaf_powder.jpg", description: "Iron-rich curry leaf powder.", stock: 40, isVegetarian: true },
    { id: "powder_004", name: "Mudakathan Powder", name_tamil: "முடக்காத்தான் சாதப்பொடி", category: "rice_powders", price: 160, mrp: 180, unit: "200g", badges: ["100% Home Made"], image: "mudakathan.jpg", description: "Medicinal powder for joint pain relief.", stock: 25, isVegetarian: true },
    
    // MALTS & DRINK MIXES (5)
    { id: "malt_001", name: "ABC Malt", name_tamil: "Apple Beetroot Carrot Malt", category: "malts", price: 280, mrp: 320, unit: "250g", badges: ["100% Home Made"], image: "abc_malt.jpg", description: "Nutritious Apple, Beetroot, Carrot malt.", stock: 25, isVegetarian: true },
    { id: "malt_002", name: "Carrot Malt", name_tamil: "கேரட் மால்ட்", category: "malts", price: 260, mrp: 290, unit: "250g", badges: ["100% Home Made"], image: "carrot_malt.jpg", description: "Pure carrot malt. Rich in Vitamin A.", stock: 30, isVegetarian: true },
    { id: "malt_003", name: "Beetroot Malt", name_tamil: "பீட்ரூட் மால்ட்", category: "malts", price: 270, mrp: 300, unit: "250g", badges: ["100% Home Made"], image: "beetroot_malt.jpg", description: "Iron-rich beetroot malt.", stock: 28, isVegetarian: true },
    { id: "malt_004", name: "Red Banana Malt", name_tamil: "சிவப்பு வாழைப்பழம் மால்ட்", category: "malts", price: 300, mrp: 350, unit: "250g", badges: ["100% Home Made"], image: "red_banana_malt.jpg", description: "Natural energy booster from red bananas.", stock: 20, isVegetarian: true },
    { id: "dates_001", name: "Homemade Dates Powder", name_tamil: "பேரீச்சம்பழம் மால்ட்", category: "malts", price: 280, mrp: 320, unit: "250g", badges: ["No Sugar", "No Preservatives"], image: "dates_powder.jpg", description: "Natural sweetener and energy booster.", stock: 35, isVegetarian: true },
    
    // HEALTH MIXES (1)
    { id: "health_001", name: "Sprouted Health Mix", name_tamil: "முளைகட்டிய சத்துமாவு", category: "health_mixes", price: 350, mrp: 400, unit: "500g", badges: ["Certified Organic", "100% Home Made"], image: "sprouted_health_mix.jpg", description: "Complete nutrition from 7 sprouted grains.", stock: 30, isVegetarian: true },
    
    // SOUP POWDERS (1)
    { id: "soup_001", name: "Mudavattukkal Kizhangu Soup Podi", name_tamil: "முடவாட்டுக்கால் கிழங்கு சூப் பொடி", category: "soups", price: 220, mrp: 250, unit: "200g", badges: ["No Sugar", "No Preservatives", "100% Home Made"], image: "mudavattukkal.jpg", description: "Traditional medicinal root soup powder for joint pain.", stock: 25, isVegetarian: true },
    
    // MASALA POWDERS (4)
    { id: "masala_001", name: "Karuppu Ulunthankal Mix", name_tamil: "கருப்பு உளுந்தங்கள் மிக்ஸ்", category: "masalas", price: 180, mrp: 200, unit: "250g", badges: [], image: "black_pepper_mix.jpg", description: "Black pepper and black urad dal mix. Boosts immunity.", stock: 40, isVegetarian: true },
    { id: "masala_002", name: "Kuzhambu Masala", name_tamil: "குழம்பு மசாலா", category: "masalas", price: 150, mrp: 170, unit: "200g", badges: ["100% Home Made"], image: "kuzhambu_masala.jpg", description: "Authentic Tamil Nadu kuzhambu masala.", stock: 45, isVegetarian: true },
    { id: "masala_003", name: "Mutton Chops Masala", name_tamil: "மட்டன் சாப்ஸ் மசாலா", category: "masalas", price: 200, mrp: 230, unit: "200g", badges: ["100% Home Made"], image: "mutton_masala.jpg", description: "Special blend for tender mutton chops.", stock: 30, isVegetarian: false },
    { id: "masala_004", name: "Naatu Kozhi Kuzhambu Masala", name_tamil: "நாட்டு கோழி குழம்பு மசாலா", category: "masalas", price: 180, mrp: 210, unit: "200g", badges: ["100% Home Made"], image: "naatu_kozhi_masala.jpg", description: "Authentic country chicken curry masala.", stock: 35, isVegetarian: false },
    
    // LADDUS - 15 Varieties
    { id: "laddu_001", name: "Thinai Laddu", name_tamil: "தினை லட்டு", category: "laddus", price: 280, mrp: 320, unit: "250g (4 pcs)", badges: ["100% Home Made"], image: "thinai_laddu.jpg", description: "Foxtail millet laddus. Diabetic-friendly.", stock: 30, isVegetarian: true },
    { id: "laddu_002", name: "Nilakkadalai Laddu", name_tamil: "நிலக்கடலை லட்டு", category: "laddus", price: 260, mrp: 290, unit: "250g (4 pcs)", badges: ["100% Home Made"], image: "peanut_laddu.jpg", description: "Protein-rich peanut laddus.", stock: 35, isVegetarian: true },
    { id: "laddu_003", name: "Pottukadalai Laddu", name_tamil: "பொட்டுகடலை லட்டு", category: "laddus", price: 240, mrp: 270, unit: "250g (4 pcs)", badges: ["100% Home Made"], image: "pottukadalai_laddu.jpg", description: "Roasted gram dal laddus. Light and protein-rich.", stock: 40, isVegetarian: true },
    { id: "laddu_004", name: "Vellai Cholam Laddu", name_tamil: "வெள்ளை சோளம் லட்டு", category: "laddus", price: 270, mrp: 300, unit: "250g (4 pcs)", badges: ["100% Home Made"], image: "white_jowar_laddu.jpg", description: "White jowar millet laddus.", stock: 25, isVegetarian: true },
    { id: "laddu_005", name: "Sivappu Arisi Laddu", name_tamil: "சிவப்பு அரிசி லட்டு", category: "laddus", price: 300, mrp: 340, unit: "250g (4 pcs)", badges: ["100% Home Made"], image: "red_rice_laddu.jpg", description: "Red rice laddus. Rich in antioxidants.", stock: 20, isVegetarian: true },
    { id: "laddu_006", name: "Siruthaniya Laddu", name_tamil: "சிறு தானிய லட்டு", category: "laddus", price: 320, mrp: 360, unit: "250g (4 pcs)", badges: ["100% Home Made"], image: "mixed_millet_laddu.jpg", description: "Mixed small millet laddus.", stock: 25, isVegetarian: true },
    { id: "laddu_007", name: "Paasipayaru Laddu", name_tamil: "பாசிபயறு லட்டு", category: "laddus", price: 280, mrp: 310, unit: "250g (4 pcs)", badges: ["100% Home Made"], image: "green_gram_laddu.jpg", description: "Green gram laddus. High protein.", stock: 30, isVegetarian: true },
    { id: "laddu_008", name: "Karuppu Ulundhu Kavuni Arisi Laddu", name_tamil: "கருப்பு உளுந்து கவுனி அரிசி லட்டு", category: "laddus", price: 350, mrp: 400, unit: "250g (4 pcs)", badges: ["100% Home Made"], image: "black_gram_rice_laddu.jpg", description: "Black urad dal and black rice laddu.", stock: 20, isVegetarian: true },
    { id: "laddu_009", name: "Rava Laddu", name_tamil: "ரவா லட்டு", category: "laddus", price: 220, mrp: 250, unit: "250g (4 pcs)", badges: ["100% Home Made"], image: "rava_laddu.jpg", description: "Classic semolina laddus.", stock: 45, isVegetarian: true },
    { id: "laddu_010", name: "Samba Rava Laddu", name_tamil: "சம்பா ரவை லட்டு", category: "laddus", price: 260, mrp: 290, unit: "250g (4 pcs)", badges: ["100% Home Made"], image: "samba_rava_laddu.jpg", description: "Samba wheat rava laddus.", stock: 35, isVegetarian: true },
    { id: "laddu_011", name: "Samai Laddu", name_tamil: "சாமை லட்டு", category: "laddus", price: 290, mrp: 330, unit: "250g (4 pcs)", badges: ["100% Home Made"], image: "samai_laddu.jpg", description: "Little millet laddus.", stock: 28, isVegetarian: true },
    { id: "laddu_012", name: "Avarambu Laddu", name_tamil: "ஆவாரம்பூ லட்டு", category: "laddus", price: 300, mrp: 350, unit: "250g (4 pcs)", badges: ["100% Home Made"], image: "avarambu_laddu.jpg", description: "Medicinal Avaram flower laddus. Great for skin.", stock: 25, isVegetarian: true },
    { id: "laddu_013", name: "Kambu Laddu", name_tamil: "கம்பு லட்டு", category: "laddus", price: 270, mrp: 300, unit: "250g (4 pcs)", badges: ["100% Home Made"], image: "pearl_millet_laddu.jpg", description: "Pearl millet laddus. Cooling effect.", stock: 30, isVegetarian: true },
    { id: "laddu_014", name: "Ragi Laddu", name_tamil: "ராகி லட்டு", category: "laddus", price: 260, mrp: 300, unit: "250g (4 pcs)", badges: ["100% Home Made"], image: "ragi_laddu.jpg", description: "Finger millet laddus. High calcium.", stock: 35, isVegetarian: true },
    { id: "laddu_015", name: "Panankizhangu Laddu", name_tamil: "பனங்கிழங்கு லட்டு", category: "laddus", price: 320, mrp: 360, unit: "250g (4 pcs)", badges: ["100% Home Made"], image: "panankizhangu_laddu.jpg", description: "Palm tuber laddus. Rare and medicinal.", stock: 20, isVegetarian: true }
];

// Category mapping for display
const categoryNames = {
    'kanji_mixes': 'Kanji Mixes',
    'pongal_mixes': 'Pongal Mixes',
    'tiffin_mixes': 'Tiffin Mixes',
    'rice_powders': 'Rice & Idli Powders',
    'malts': 'Malts & Drink Mixes',
    'health_mixes': 'Health Mixes',
    'soups': 'Soup Powders',
    'masalas': 'Masala Powders',
    'laddus': 'Laddus'
};

// Get category count
function getCategoryCount(category) {
    if (category === 'all') return products.length;
    return products.filter(p => p.category === category).length;
}