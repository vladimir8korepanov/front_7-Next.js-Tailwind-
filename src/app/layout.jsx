import { Providers } from './providers'; // Импортируем провайдер
import '../styles/globals.css';

export const metadata = {
  title: 'Drift car',
  description: 'Приложение с тачками',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
