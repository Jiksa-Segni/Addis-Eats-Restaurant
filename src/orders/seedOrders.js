const DAY = 24 * 60 * 60 * 1000;

const line = (id, name, price, image, qty) => ({ id, name, price, image, qty });

/**
 * A few past orders so the admin dashboard has something meaningful to show on
 * a first visit. Customer order history is filtered by phone, so these never
 * show up for the signed-in shopper.
 */
export const SEED_ORDERS = [
  {
    customer: { name: 'Hanna Bekele', phone: '0911234567' },
    area: 'bole',
    status: 'delivered',
    createdAt: Date.now() - 2 * DAY,
    instructions: '',
    items: [line('doro-wat', 'Doro Wat', 620, '/images/doro-wat.jpg', 2), line('buna', 'Buna', 90, '/images/buna.jpg', 2)],
  },
  {
    customer: { name: 'Yonas Tesfaye', phone: '0912445890' },
    area: 'kazanchis',
    status: 'delivered',
    createdAt: Date.now() - 1 * DAY,
    instructions: 'Extra napkins please.',
    items: [line('margherita', 'Margherita', 450, '/images/margherita.jpg', 1), line('mango-juice', 'Fresh Mango Juice', 120, '/images/mango-juice.jpg', 2)],
  },
  {
    customer: { name: 'Selam Girma', phone: '0930118224' },
    area: 'gerji',
    status: 'preparing',
    createdAt: Date.now() - 4 * 60 * 60 * 1000,
    instructions: '',
    items: [line('addis-smash-burger', 'Addis Smash Burger', 380, '/images/addis-smash-burger.jpg', 2), line('crispy-chicken-burger', 'Crispy Chicken Burger', 360, '/images/crispy-chicken-burger.jpg', 1)],
  },
  {
    customer: { name: 'Abel Mekonnen', phone: '0988776655' },
    area: 'piassa',
    status: 'pending',
    createdAt: Date.now() - 90 * 60 * 1000,
    instructions: 'Mild spice, please.',
    items: [line('beyaynetu', 'Beyaynetu', 480, '/images/beyaynetu.jpg', 1), line('kitfo', 'Kitfo', 720, '/images/kitfo.jpg', 1)],
  },
  {
    customer: { name: 'Meron Haile', phone: '0911909090' },
    area: 'summit',
    status: 'delivering',
    createdAt: Date.now() - 35 * 60 * 1000,
    instructions: '',
    items: [line('berbere-chicken-pizza', 'Berbere Chicken Pizza', 620, '/images/berbere-chicken-pizza.jpg', 2)],
  },
];
