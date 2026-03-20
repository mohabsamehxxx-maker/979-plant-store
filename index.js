import { generatePlantImage, getAllPlants, getFeaturedPlants } from './api_service.js';

const FEATURED_COUNT = 3;

async function initHero() {
  try {
    const imageUrl = await generatePlantImage('Monstera Deliciosa tropical green plant in white pot professional photography');
    const heroImage = document.getElementById('hero-image');
    heroImage.innerHTML = `<img src="${imageUrl}" alt="Monstera Deliciosa" class="w-full h-full object-cover rounded-2xl">`;
  } catch (error) {
    console.error('Hero image failed:', error);
  }
}

async function initFeaturedPlants() {
  try {
    const plants = await getFeaturedPlants(FEATURED_COUNT);
    const container = document.getElementById('featured-plants');
    
    const plantCards = plants.map(plant => `
      <a href="product.html?id=${plant.id}" class="group">
        <div class="relative overflow-hidden rounded-xl bg-gray-100 h-80 mb-4">
          <img id="plant-${plant.id}" src="" alt="${plant.name}" class="w-full h-full object-cover group-hover:scale-105 transition duration-500">
          <div class="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition duration-300 rounded-xl"></div>
        </div>
        <div class="space-y-2">
          <h3 class="font-poppins font-semibold text-lg text-gray-900 group-hover:text-green-600 transition">${plant.name}</h3>
          <p class="text-sm text-gray-600">${plant.description}</p>
          <div class="flex justify-between items-center pt-2">
            <span class="font-poppins font-bold text-green-600">${plant.price} ر.س</span>
            <span class="text-xs bg-green-50 text-green-700 px-3 py-1 rounded-full">${plant.care_level}</span>
          </div>
        </div>
      </a>
    `).join('');
    
    container.innerHTML = plantCards;
    
    plants.forEach(async plant => {
      try {
        const imageUrl = await generatePlantImage(`${plant.name} indoor plant professional photography studio white background`);
        const img = document.getElementById(`plant-${plant.id}`);
        if (img) img.src = imageUrl;
      } catch (error) {
        console.error(`Failed to load image for ${plant.name}:`, error);
      }
    });
  } catch (error) {
    console.error('Featured plants failed:', error);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initHero();
  initFeaturedPlants();
});
