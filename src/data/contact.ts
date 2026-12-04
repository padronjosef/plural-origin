export const contact = {
  email: 'support@pluralorigin.com',
  whatsapp: '16178529078',
  phone: '+1 (617) 852-9078',
  address: '2222 W Grand River Ave STE A, OKEMOS, MI 48864',
  map: 'https://www.google.com/maps/search/?api=1&query=2222+W+Grand+River+Ave+STE+A%2C+OKEMOS%2C+MI+48864'
};

export const phoneUrl = 'tel:' + contact.phone.replace(/[^+\d]/g, '');
