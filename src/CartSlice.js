import { createSlice } from '@reduxjs/toolkit';

export const CartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [], // Aquí guardarás los productos añadidos al carrito
    plants: [
      {
        category: "Medicinal Plants",
        plants: [
          {
            id: "MD01",
            name: "Aloe Vera",
            image: "https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?q=80&w=500&auto=format&fit=crop",
            description: "Soothing gel for burns and skin care.",
            cost: 15
          },
          {
            id: "MD02",
            name: "Lavender",
            image: "https://images.unsplash.com/photo-1591011481351-019c3ee82973?q=80&w=500&auto=format&fit=crop",
            description: "Calming scent for relaxation and sleep.",
            cost: 12
          },
          {
            id: "MD03",
            name: "Peppermint",
            image: "https://images.unsplash.com/photo-1603517178713-3566f125a0a3?q=80&w=500&auto=format&fit=crop",
            description: "Refreshing herb for digestive health.",
            cost: 8
          },
          {
            id: "MD04",
            name: "Echinacea",
            image: "https://images.unsplash.com/photo-1626015505030-9b34927f8723?q=80&w=500&auto=format&fit=crop",
            description: "Boosts the immune system naturally.",
            cost: 18
          },
          {
            id: "MD05",
            name: "Calendula",
            image: "https://images.unsplash.com/photo-1616834468200-f9250058ecdf?q=80&w=500&auto=format&fit=crop",
            description: "Heals minor cuts and skin irritations.",
            cost: 10
          },
          {
            id: "MD06",
            name: "Chamomile",
            image: "https://images.unsplash.com/photo-1595304677271-29177a49a930?q=80&w=500&auto=format&fit=crop",
            description: "Gentle tea for anxiety and digestion.",
            cost: 11
          }
        ]
      },
      {
        category: "Air Purifying Plants",
        plants: [
          {
            id: "AP01",
            name: "Snake Plant",
            image: "https://images.unsplash.com/photo-1599591037488-8267252277d3?q=80&w=500&auto=format&fit=crop",
            description: "Produces oxygen at night, very low maintenance.",
            cost: 22
          },
          {
            id: "AP02",
            name: "Spider Plant",
            image: "https://images.unsplash.com/photo-1572688062de3-9bc45946ca18?q=80&w=500&auto=format&fit=crop",
            description: "Filters toxins like formaldehyde from the air.",
            cost: 14
          },
          {
            id: "AP03",
            name: "Peace Lily",
            image: "https://images.unsplash.com/photo-1597055181300-e3633a207519?q=80&w=500&auto=format&fit=crop",
            description: "Beautiful white blooms that clean indoor air.",
            cost: 25
          },
          {
            id: "AP04",
            name: "Boston Fern",
            image: "https://images.unsplash.com/photo-1510253687672-8889146f4946?q=80&w=500&auto=format&fit=crop",
            description: "Natural humidifier for dry indoor spaces.",
            cost: 19
          },
          {
            id: "AP05",
            name: "Rubber Plant",
            image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?q=80&w=500&auto=format&fit=crop",
            description: "Large, glossy leaves that absorb pollutants.",
            cost: 28
          },
          {
            id: "AP06",
            name: "Pothos",
            image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=500&auto=format&fit=crop",
            description: "Fast-growing vine that is hard to kill.",
            cost: 13
          }
        ]
      },
      {
        category: "Aromatic Plants",
        plants: [
          {
            id: "AM01",
            name: "Rosemary",
            image: "https://images.unsplash.com/photo-1515516969-d4008cc6241a?q=80&w=500&auto=format&fit=crop",
            description: "Woody herb with a needle-like fragrance.",
            cost: 10
          },
          {
            id: "AM02",
            name: "Basil",
            image: "https://images.unsplash.com/photo-1618375531912-77ac36b03002?q=80&w=500&auto=format&fit=crop",
            description: "Sweet fragrance, perfect for culinary use.",
            cost: 7
          },
          {
            id: "AM03",
            name: "Thyme",
            image: "https://images.unsplash.com/photo-1588939768132-ec3ea03b44b8?q=80&w=500&auto=format&fit=crop",
            description: "Small leaves with a strong, earthy aroma.",
            cost: 9
          },
          {
            id: "AM04",
            name: "Lemon Balm",
            image: "https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?q=80&w=500&auto=format&fit=crop",
            description: "Citrusy scent that attracts bees and butterflies.",
            cost: 12
          },
          {
            id: "AM05",
            name: "Sage",
            image: "https://images.unsplash.com/photo-1614032128863-718e82d1976a?q=80&w=500&auto=format&fit=crop",
            description: "Velvety leaves with a savory, herbal smell.",
            cost: 11
          },
          {
            id: "AM06",
            name: "Jasmine",
            image: "https://images.unsplash.com/photo-1502444330042-d1a1ddf9bb5b?q=80&w=500&auto=format&fit=crop",
            description: "Intense floral fragrance for gardens.",
            cost: 30
          }
        ]
      }
    ]
  },
  reducers: {
    addToCart: (state, action) => {
      const { plant } = action.payload;
      const existingItem = state.items.find((item) => item.id === plant.id);

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({ ...plant, quantity: 1 });
      }
    },
    addItem: (state, action) => {
      const plantId = action.payload;
      const cartPlant = state.items.find(plant => plant.id === plantId);
      if (cartPlant) {
        cartPlant.quantity++;
      }
    },
    reduceItem: (state, action) => {
      const plantId = action.payload;
      const index = state.items.findIndex(plant => plant.id === plantId);
      if (index !== -1) {
        if (state.items[index].quantity > 1) {
          state.items[index].quantity--;
        } else {
          state.items.splice(index, 1);
        }
      }
    },
    deleteItem: (state, action) => {
      const plantId = action.payload;
      const index = state.items.findIndex(plant => plant.id === plantId);
      if (index !== -1) {
        state.items.splice(index, 1);
      }
    },
    emptyCart: (state) => {
      state.items = [];
    },
  },
});

export const { addToCart, addItem, reduceItem, deleteItem, emptyCart } = CartSlice.actions;

export default CartSlice.reducer;
