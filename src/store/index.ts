import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './cartSlice';
import loadingReducer from './loadingSlice';

// ✅ 여러 slice를 하나의 store로 합침
// Zustand는 store를 기능별로 따로 만들었지만(useCartStore, useLoadingStore),
// Redux는 앱 전체에 store가 "딱 하나"이고, 그 안에 slice별로 칸이 나뉨
//   → state.cart.cart / state.loading.isLoading
export const store = configureStore({
  reducer: {
    cart: cartReducer,
    loading: loadingReducer,
  },
});

// ✅ TypeScript용 타입 (useSelector, useDispatch에서 사용)
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

// 장바구니를 저장할 localStorage 키
export const CART_STORAGE_KEY = 'shopping-cart-rtk';
