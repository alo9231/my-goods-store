import axios from "axios";
import { store } from "@/store";
import { setIsLoading } from "@/store/loadingSlice";

// 1. Axios 인스턴스 생성
export const api = axios.create({
  baseURL: 'https://dummyjson.com',
  timeout: 5000,
});

/**
 * 2. 요청 인터셉터 (데이터 요청 직전)
 * - Redux 스토어를 통해 전역 로딩 상태를 true로 변경함
 * - 컴포넌트 밖(훅을 못 쓰는 곳)이라 store.dispatch를 직접 호출
 *   (Zustand의 useLoadingStore.getState().setIsLoading()과 같은 역할)
 */
api.interceptors.request.use((config) => {
  store.dispatch(setIsLoading(true));
  return config;
});

/**
 * 3. 응답 인터셉터 (데이터 도착 후)
 * - 요청이 성공하거나 실패했을 때 모두 로딩 상태를 false로 변경함
 */
api.interceptors.response.use(
  (response) => {
    store.dispatch(setIsLoading(false));
    return response;
  },
  (error) => {
    store.dispatch(setIsLoading(false));
    return Promise.reject(error);
  }
);

export default api;