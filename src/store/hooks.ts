import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from './index';

// ✅ 타입이 붙은 훅을 한 번만 만들어 두고 컴포넌트에서는 이것만 사용
// (매번 useSelector((state: RootState) => ...)처럼 타입을 적지 않아도 됨)
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();
