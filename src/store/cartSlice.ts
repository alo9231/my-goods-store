import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { CartState } from '@/types/cart';
import { Product } from '@/types/product';

// ✅ Zustand의 create((set) => ({ ... }))에 해당하는 부분
// state 모양(initialState)과 state를 바꾸는 함수들(reducers)을 한 곳에 모아 둠
const initialState: CartState = {
  cart: [],
};

const cartSlice = createSlice({
  name: 'cart', // action 이름 앞에 붙음 (예: 'cart/addItem') → Redux DevTools에서 보임
  initialState,
  reducers: {
    // 장바구니 담기 : 기존에 있으면 수량만 올리고, 없으면 새로 추가
    // ✅ RTK는 내부에서 Immer를 써서 state.cart.push()처럼 "직접 바꾸는" 코드를 써도 불변성이 지켜짐
    //    (Zustand에서는 ...spread / map으로 새 배열을 직접 만들어야 했음)
    addItem: (state, action: PayloadAction<Product>) => {
      const exist = state.cart.find((item) => item.id === action.payload.id);
      if (exist) {
        exist.quantity = (exist.quantity || 0) + 1;
      } else {
        state.cart.push({ ...action.payload, quantity: 1 });
      }
    },

    // 수량 증가 (+)
    addQuantity: (state, action: PayloadAction<number>) => {
      const item = state.cart.find((item) => item.id === action.payload);
      if (item) item.quantity = (item.quantity || 0) + 1;
    },

    // 수량 감소 (-) : 1 밑으로는 안 내려감
    removeQuantity: (state, action: PayloadAction<number>) => {
      const item = state.cart.find((item) => item.id === action.payload);
      if (item && (item.quantity || 0) > 1) item.quantity = (item.quantity || 0) - 1;
    },

    // 상품 삭제
    deleteItem: (state, action: PayloadAction<number>) => {
      state.cart = state.cart.filter((item) => item.id !== action.payload);
    },

    // 전체 삭제
    clearCart: (state) => {
      state.cart = [];
    },

    // ✅ localStorage에 저장해 둔 장바구니를 불러올 때 사용 (Zustand persist가 자동으로 해주던 일)
    hydrateCart: (state, action: PayloadAction<Product[]>) => {
      state.cart = action.payload;
    },
  },
});

// createSlice가 reducer 이름대로 action 생성 함수를 자동으로 만들어 줌
export const { addItem, addQuantity, removeQuantity, deleteItem, clearCart, hydrateCart } = cartSlice.actions;
export default cartSlice.reducer;
