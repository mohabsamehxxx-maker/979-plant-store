import { generatePlantImage, getPlantsByCategory } from './api_service.js';

const categoryMap = {
  easy: 'سهلة العناية',
  flowering: 'نباتات مزهرة',
  hanging: 'نباتات معلقة',
  shade: 'نباتات الظل'
};

async function loadCategory() {
  const cat = new URLSearchParams(window.location.search).get('cat') || 'easy';
  const categoryTitle = categoryMap[cat] || 'جميع النباتات';
  
  document.getElementById('category-title').textContent = categoryTitle;
  
  try {
    const plants = await getPlantsByCategory(cat);
    document.getElementById('count-text').textContent = `${plants.length} منتج`;
    
    const grid = document.getElementById('products-grid');
    grid.innerHTML = plants.map(plant => `
      <a href="product.html?id=${plant.id}" class="group">
        <div class="relative overflow-hidden rounded-xl bg-gray-100 h-64 mb-4">
          <img id="cat-${plant.id}" src="" alt="${plant.name}" class="w-full h-full object-cover group-hover:scale-105 transition duration-500">
        </div>
        <div class="space-y-2">
          <h3 class="font-poppins font-semibold text-gray-900 group-hover:text-green-600 transition">${plant.name}</h3>
          <div class="flex justify-between items-center">
            <span class="font-poppins font-bold text-green-600">${plant.price} ر.س</span>
            <span class="text-xs bg-green-50 text-green-700 px-2 py-1 rounded">${plant.care_level}</span>
          </div>
        </div>
      </a>
    `).join('');
    
    plants.forEach(async plant => {
      const img = await generatePlantImage(`${plant.name} plant professional photography`);
      const el = document.getElementById(`cat-${plant.id}`);
      if (el) el.src = img;
    });
  } catch (error) {
    console.error('Error loading category:', error);
  }
}

document.addEventListener('DOMContentLoaded', loadCategory);
