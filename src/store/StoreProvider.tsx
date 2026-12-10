'use client';

import { useEffect } from 'react';
import { Provider } from 'react-redux';
import { store, CART_STORAGE_KEY } from './index';
import { hydrateCart } from './cartSlice';

// ✅ Redux는 <Provider>로 앱을 감싸야 컴포넌트에서 store를 쓸 수 있음 (Zustand는 필요 없었음)
// layout.tsx는 서버 컴포넌트라 Provider를 직접 못 쓰기 때문에, 'use client' 컴포넌트로 따로 분리
export default function StoreProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // 1. 처음 열었을 때 localStorage에 저장된 장바구니 불러오기
    //    (서버 렌더링 때는 localStorage가 없어서, 브라우저에서 화면이 뜬 뒤 useEffect에서 불러옴)
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (saved) store.dispatch(hydrateCart(JSON.parse(saved)));
    } catch {
      localStorage.removeItem(CART_STORAGE_KEY); // 저장값이 깨져 있으면 지우고 빈 장바구니로 시작
    }

    // 2. 그 뒤로는 장바구니가 바뀔 때마다 localStorage에 저장
    //    → Zustand의 persist 미들웨어가 자동으로 해주던 일을 직접 구현
    let prevCart = store.getState().cart.cart;
    const unsubscribe = store.subscribe(() => {
      const { cart } = store.getState().cart;
      if (cart !== prevCart) { // 장바구니가 아닌 다른 state(로딩 등)가 바뀔 때는 저장 안 함
        prevCart = cart;
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
      }
    });

    return unsubscribe;
  }, []);

  return <Provider store={store}>{children}</Provider>;
}
