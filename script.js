const card = document.getElementById('card');
const corners = {
  tl: card.querySelector('.top-left'),
  tr: card.querySelector('.top-right'),
  bl: card.querySelector('.bottom-left'),
  br: card.querySelector('.bottom-right')
};

card.addEventListener('mousemove', e => {
  const rect = card.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  // Qaysi burchakka yaqinligini aniqlash
  const horiz = x < rect.width / 2 ? 'l' : 'r';
  const vert = y < rect.height / 2 ? 't' : 'b';
  const activeCorner = vert + horiz;

  // Barcha burchaklarni pasaytirish
  Object.values(corners).forEach(c => c.classList.remove('active'));

  // Faqat yaqin burchakka highlight berish
  if (activeCorner === 'tl') corners.tl.classList.add('active');
  if (activeCorner === 'tr') corners.tr.classList.add('active');
  if (activeCorner === 'bl') corners.bl.classList.add('active');
  if (activeCorner === 'br') corners.br.classList.add('active');
});

card.addEventListener('mouseleave', () => {
  Object.values(corners).forEach(c => c.classList.remove('active'));
});