import { create } from 'zustand'

export const useSearchStore = create((set) => ({
  query: '',
  selectedCategory: 'all',
  sortBy: 'featured',
  priceRange: [0, 2000],

  setQuery: (query) => set({ query }),
  setCategory: (selectedCategory) => set({ selectedCategory }),
  setSortBy: (sortBy) => set({ sortBy }),
  setPriceRange: (priceRange) => set({ priceRange }),
  reset: () => set({ query: '', selectedCategory: 'all', sortBy: 'featured', priceRange: [0, 2000] }),
}))
