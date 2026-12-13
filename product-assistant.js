(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.NexoraProductAssistant = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  const catalogue = {
    cable: {
      name: 'Clamp-Mount Under-Desk Cable Tray',
      summary: 'A no-drill steel mesh tray intended to lift power strips and loose cables away from the floor and desktop.',
      supplier: 'Dongguan Jia En Technology Co., Ltd. (supplier name shown on the research listing; not independently verified).',
      risk: 'Verify clamp range, steel thickness, coating, edge finish, the stated load claim, desk compatibility, packaging and a physical sample.'
    },
    light: {
      name: 'Rechargeable Motion-Sensor Cabinet Light',
      summary: 'A magnetic rechargeable light bar intended for wardrobes, cabinets and other dark indoor spaces.',
      supplier: 'Shenzhen Chengjie Lighting Co., Ltd. (supplier name shown on the research listing; not independently verified).',
      risk: 'Verify battery capacity and safety, charging port, runtime, sensor accuracy, light output, certifications and battery-shipping rules.'
    },
    stand: {
      name: 'Foldable Adjustable Aluminum Laptop Stand',
      summary: 'A portable riser intended to improve laptop screen height and free up desk space.',
      supplier: 'Shenzhen Leadingplus Electronic Co., Ltd. (supplier name shown on the research listing; a marketplace badge is not a factory audit).',
      risk: 'Verify hinge durability, stability, load rating, anti-slip pads, metal thickness, device-size fit and dimensional shipping cost.'
    }
  };
  const unavailable = {
    price: 'A supplier marketplace listing price is shown on the research card, but it is not an approved selling price or landed cost. NEXORA has not approved a customer price.',
    stock: 'Stock is not confirmed. This is a research candidate, not approved inventory, and NEXORA cannot currently accept an order for it.',
    shipping: 'International delivery is not available to promise. No supplier, shipping route, fulfilment partner or delivery timeframe has been approved.',
    warranty: 'No warranty or returns policy has been approved for this candidate. Please do not promise warranty coverage.',
  };
  function answer(productId, question) {
    const item = catalogue[productId];
    if (!item) throw new Error('Choose a listed research candidate.');
    if (question === 'summary') return `${item.name}: ${item.summary} Status: research only—not available to buy.`;
    if (question === 'supplier') return item.supplier;
    if (question === 'risk') return item.risk;
    if (Object.prototype.hasOwnProperty.call(unavailable, question)) return unavailable[question];
    return 'This detail is not present in the approved research card. Escalate to a human reviewer; do not guess.';
  }
  return { answer };
});

if (typeof document !== 'undefined') {
  const init = () => {
    const form = document.getElementById('product-assistant-form');
    const output = document.getElementById('assistant-answer');
    if (!form || !output || !globalThis.NexoraProductAssistant) return;
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const product = document.getElementById('assistant-product').value;
      const question = document.getElementById('assistant-question').value;
      try {
        output.value = globalThis.NexoraProductAssistant.answer(product, question);
      } catch (error) {
        output.value = 'Unable to answer: ' + error.message;
      }
    });
    form.addEventListener('reset', () => { output.value = ''; });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
}
