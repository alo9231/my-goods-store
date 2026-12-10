import { Product } from '@/types/product';

// ✅ Redux에서는 state 모양만 정의 (state를 바꾸는 함수는 cartSlice의 reducers에 있음)
export interface CartState {
  cart: Product[];
}
