'use client'; // Указываем, что это клиентский компонент

import { store } from './store';
import { Provider } from 'react-redux';

export function Providers({ children }) {
  return <Provider store={store}>{children}</Provider>;
}