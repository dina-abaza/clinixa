import { useEffect } from 'react';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Theme = 'light' | 'dark';

interface ThemeState {
  theme: Theme;
  toggleTheme: () => void;
}

/**
 * حالة الوضع الفاتح/الداكن — موحّدة على مستوى التطبيق بالكامل (Zustand +
 * `persist`، نفس أسلوب `authStore.ts`)، بدل الحالة المحلية المنفصلة لكل
 * شاشة اللي كانت بترجع للفاتح افتراضيًا عند أي تنقّل أو إعادة تشغيل.
 * التحميل الأول (قبل ما React يرسم) بيتظبط فورًا في index.html عشان
 * يمنع وميض بالوضع الخطأ.
 */
const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      theme: 'light',
      toggleTheme: () => set((s) => ({ theme: s.theme === 'dark' ? 'light' : 'dark' })),
    }),
    { name: 'clinixa.theme' },
  ),
);

export function useTheme() {
  const theme = useThemeStore((s) => s.theme);
  const toggleTheme = useThemeStore((s) => s.toggleTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  return { theme, toggleTheme };
}
