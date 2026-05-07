import { configureStore } from '@reduxjs/toolkit';
import savedReducer from '../features/saved/savedSlice';

const savedFromStorage = () => {
  try {
    const rawValue = window.localStorage.getItem('foodfacts_saved');
    return rawValue ? JSON.parse(rawValue) : [];
  } catch (error) {
    return [];
  }
};

export const store = configureStore({
  reducer: {
    saved: savedReducer,
  },
  preloadedState: {
    saved: {
      items: savedFromStorage(),
    },
  },
});

store.subscribe(() => {
  const state = store.getState();
  window.localStorage.setItem('foodfacts_saved', JSON.stringify(state.saved.items));
});
