import { generateImageViaBytePlus } from './image_generation.js';

const PLANTS_DB = [
  {
    id: 'pothos',
    name: 'Pothos (اللبلاب)',
    name_en: 'Pothos',
    description: 'نبات سهل جداً، يتحمل الإضاءة المنخفضة',
    price: 45,
    category: 'easy',
    care_level: 'سهل جداً',
    size: '20-30 سم',
    humidity_level: 'متوسطة',
    care: {
      lighting: 'يتحمل الإضاءة المنخفضة، لكن يفضل الساطعة غير المباشرة.',
      watering: 'ري معتدل. اترك التربة تجف قليلاً بين الريات.',
      humidity: 'متوسطة. يفضل رطوبة معتدلة.',
      temperature: '18-25 درجة مئوية',
      fertilizing: 'سميد مرة كل شهرين في الربيع والصيف.'
    }
  },
  {
    id: 'snake_plant',
    name: 'Snake Plant (جلد النمر)',
    name_en: 'Snake Plant',
    description: 'نبات متسامح جداً، يتحمل الإهمال',
    price: 55,
    category: 'easy',
    care_level: 'سهل جداً',
    size: '30-50 سم',
    humidity_level: 'منخفضة',
    care: {
      lighting: 'يتحمل الظل الخفيف جداً، لكن يزدهر بالضوء الساطع.',
      watering: 'ري قليل جداً. اترك التربة تجف تماماً بين الريات.',
      humidity: 'منخفضة. لا يحتاج رطوبة عالية.',
      temperature: '16-25 درجة مئوية',
      fertilizing: 'سميد مرة كل 3-4 أشهر في موسم النمو.'
    }
  },
  {
    id: 'monstera',
    name: 'Monstera Deliciosa (مونستيرا)',
    name_en: 'Monstera Deliciosa',
    description: 'نبات استوائي جميل بأوراق مثقوبة',
    price: 120,
    category: 'hanging',
    care_level: 'متوسط',
    size: '40-60 سم',
    humidity_level: 'عالية',
    care: {
      lighting: 'إضاءة ساطعة غير مباشرة. تجنب أشعة الشمس المباشرة.',
      watering: 'ري منتظم عندما تجف التربة السطحية قليلاً.',
      humidity: 'عالية. رطب الأوراق بانتظام.',
      temperature: '20-25 درجة مئوية',
      fertilizing: 'سميد مرة كل شهرين في الربيع والصيف.'
    }
  },
  {
    id: 'peace_lily',
    name: 'Peace Lily (زنبق السلام)',
    name_en: 'Peace Lily',
    description: 'نبات مزهر جميل، يتحمل الظل',
    price: 65,
    category: 'shade',
    care_level: 'سهل جداً',
    size: '25-40 سم',
    humidity_level: 'عالية',
    care: {
      lighting: 'يفضل الظل الخفيف إلى المتوسط. يزهر بشكل أفضل بالضوء المتوسط.',
      watering: 'ري متوسط. سيخبرك النبات بحاجته للماء بتدلي أوراقه قليلاً.',
      humidity: 'عالية. رطب الأوراق بانتظام.',
      temperature: '18-25 درجة مئوية',
      fertilizing: 'سميد مرة كل شهر في موسم النمو.'
    }
  },
  {
    id: 'zz_plant',
    name: 'ZZ Plant (زامي)',
    name_en: 'ZZ Plant',
    description: 'نبات شديد التحمل، مثالي للظل',
    price: 75,
    category: 'shade',
    care_level: 'سهل جداً',
    size: '60-90 سم',
    humidity_level: 'منخفضة',
    care: {
      lighting: 'يتحمل الظل الخفيف جداً. يزدهر بالضوء المتوسط.',
      watering: 'ري قليل جداً. اترك التربة تجف تماماً بين الريات.',
      humidity: 'منخفضة. لا يحتاج رطوبة عالية.',
      temperature: '16-25 درجة مئوية',
      fertilizing: 'سميد مرة كل 3-4 أشهر في موسم النمو.'
    }
  },
  {
    id: 'fiddle_leaf_fig',
    name: 'Fiddle Leaf Fig (تين كماني)',
    name_en: 'Fiddle Leaf Fig',
    description: 'نبات فخم بأوراق كبيرة جميلة',
    price: 150,
    category: 'hanging',
    care_level: 'متوسط',
    size: '100-150 سم',
    humidity_level: 'عالية',
    care: {
      lighting: 'إضاءة ساطعة جداً بالقرب من النافذة. حساس جداً للظل.',
      watering: 'ري منتظم عندما تجف التربة السطحية. لا تفرط في الري.',
      humidity: 'عالية. رطب الأوراق بانتظام.',
      temperature: '20-25 درجة مئوية',
      fertilizing: 'سميد مرة كل شهر في الربيع والصيف.'
    }
  },
  {
    id: 'spider_plant',
    name: 'Spider Plant (العنكبوت)',
    name_en: 'Spider Plant',
    description: 'نبات معلق أنيق، سهل جداً',
    price: 35,
    category: 'hanging',
    care_level: 'سهل جداً',
    size: '20-30 سم',
    humidity_level: 'متوسطة',
    care: {
      lighting: 'إضاءة ساطعة غير مباشرة. يفضلها عن الظل.',
      watering: 'ري منتظم. أبقِ التربة رطبة قليلاً.',
      humidity: 'متوسطة. لا يحتاج رطوبة عالية جداً.',
      temperature: '16-24 درجة مئوية',
      fertilizing: 'سميد مرة كل شهرين في موسم النمو.'
    }
  },
  {
    id: 'aloe_vera',
    name: 'Aloe Vera (صبار الألوفيرا)',
    name_en: 'Aloe Vera',
    description: 'نبات عصاري، يحب الشمس',
    price: 40,
    category: 'easy',
    care_level: 'سهل جداً',
    size: '15-30 سم',
    humidity_level: 'منخفضة',
    care: {
      lighting: 'يحب الشمس الساطعة جداً. ضعه بالقرب من نافذة مشمسة.',
      watering: 'ري قليل جداً. دع التربة تجف تماماً بين الريات.',
      humidity: 'منخفضة جداً. لا يحتاج رطوبة.',
      temperature: '18-25 درجة مئوية',
      fertilizing: 'سميد مرة كل 3-4 أشهر فقط.'
    }
  },
  {
    id: 'prayer_plant',
    name: 'Prayer Plant (مارانتا)',
    name_en: 'Prayer Plant',
    description: 'نبات جميل بأوراق ملونة',
    price: 85,
    category: 'easy',
    care_level: 'متوسط',
    size: '20-30 سم',
    humidity_level: 'عالية',
    care: {
      lighting: 'إضاءة متوسطة إلى ساطعة غير مباشرة.',
      watering: 'ري منتظم. أبقِ التربة رطبة باستمرار.',
      humidity: 'عالية جداً. رطب بانتظام.',
      temperature: '20-25 درجة مئوية',
      fertilizing: 'سميد مرة كل شهر في موسم النمو.'
    }
  },
  {
    id: 'succulents',
    name: 'Succulents & Cacti (العصاريات)',
    name_en: 'Succulents & Cacti',
    description: 'نباتات عصارية متنوعة، سهلة جداً',
    price: 30,
    category: 'easy',
    care_level: 'سهل جداً',
    size: '10-20 سم',
    humidity_level: 'منخفضة',
    care: {
      lighting: 'ضوء الشمس المباشر. ضعها في أفضل مكان مشمس.',
      watering: 'ري قليل جداً. اترك التربة تجف تماماً بين الريات.',
      humidity: 'منخفضة جداً. لا تحتاج رطوبة.',
      temperature: '18-28 درجة مئوية',
      fertilizing: 'سميد مرة واحدة فقط في الربيع.'
    }
  }
];

export async function getAllPlants() {
  return PLANTS_DB;
}

export async function getFeaturedPlants(count = 3) {
  return PLANTS_DB.slice(0, count);
}

export async function getPlantById(id) {
  return PLANTS_DB.find(p => p.id === id) || PLANTS_DB[0];
}

export async function getPlantsByCategory(category) {
  return PLANTS_DB.filter(p => p.category === category);
}

export async function getRelatedPlants(category, excludeId, limit = 4) {
  return PLANTS_DB
    .filter(p => p.category === category && p.id !== excludeId)
    .slice(0, limit);
}

export async function generatePlantImage(prompt) {
  return generateImageViaBytePlus(prompt);
}
