const MAP_ADDRESS = 'Альфа Центр Здоровья, ул. Пушкина, 50, Пермь';
const MAP_TITLE = 'Клиника на карте';

function initMap() {
  const mapFrame = document.querySelector('.map-frame');
  if (!mapFrame) return;

  const query = encodeURIComponent(MAP_ADDRESS);
  mapFrame.src = `https://maps.google.com/maps?hl=ru&q=${query}&t=&z=16&ie=UTF8&iwloc=B&output=embed`;
  mapFrame.title = MAP_TITLE;
}

document.addEventListener('DOMContentLoaded', () => {
  initMap();
});
