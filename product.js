import { generatePlantImage, getPlantById, getRelatedPlants } from './api_service.js';

const plantId = new URLSearchParams(window.location.search).get('id');

async function loadProduct() {
  try {
    const plant = await getPlantById(plantId);
    
    document.getElementById('plant-name').textContent = plant.name;
    document.getElementById('plant-desc').textContent = plant.description;
    document.getElementById('plant-price').textContent = `${plant.price} ر.س`;
    document.getElementById('care-badge').textContent = plant.care_level;
    document.getElementById('category-text').textContent = plant.category;
    document.getElementById('size').textContent = plant.size || '30-40 سم';
    document.getElementById('humidity').textContent = plant.humidity_level;
    document.getElementById('lighting').textContent = plant.care.lighting;
    document.getElementById('watering').textContent = plant.care.watering;
    document.getElementById('fertilizing').textContent = plant.care.fertilizing;
    document.getElementById('humidity-detail').textContent = plant.care.humidity;
    document.getElementById('temperature').textContent = plant.care.temperature;
    
    const imageUrl = await generatePlantImage(`${plant.name} professional photography studio high quality detailed`);
    document.getElementById('main-image').src = imageUrl;
    
    const related = await getRelatedPlants(plant.category, plantId, 4);
    const relatedHtml = related.map(p => `
      <a href="product.html?id=${p.id}" class="group">
        <div class="bg-gray-100 rounded-lg h-40 mb-3 overflow-hidden">
          <img id="rel-${p.id}" src="" alt="${p.name}" class="w-full h-full object-cover group-hover:scale-105 transition">
        </div>
        <h4 class="font-poppins font-medium text-sm text-gray-900 group-hover:text-green-600 transition line-clamp-2">${p.name}</h4>
        <p class="text-green-600 font-bold text-sm mt-1">${p.price} ر.س</p>
      </a>
    `).join('');
    
    document.getElementById('related-products').innerHTML = relatedHtml;
    
    related.forEach(async p => {
      const img = await generatePlantImage(`${p.name} plant`);
      const el = document.getElementById(`rel-${p.id}`);
      if (el) el.src = img;
    });
  } catch (error) {
    console.error('Error loading product:', error);
  }
}

document.addEventListener('DOMContentLoaded', loadProduct);
