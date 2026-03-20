document.addEventListener('DOMContentLoaded', () => {
  const details = document.querySelectorAll('details');
  
  details.forEach(detail => {
    detail.addEventListener('toggle', () => {
      if (detail.open) {
        detail.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  });
});
