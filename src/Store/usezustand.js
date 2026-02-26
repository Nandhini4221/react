
import { create } from "zustand";


export const useCounterStore = create((set) => ({
  count: 0,
  increase: () => set((state) => ({ count: state.count + 1 })),
  decrease: () => set((state) => ({ count: state.count - 1 })),
  reset: () => set({ count: 0 }),
}));


export const useThemeStore = create((set) => ({
  theme: "light",
  toggleTheme: () =>
    set((state) => ({
      theme: state.theme === "light" ? "dark" : "light",
    })),
}));


export const useUserStore = create((set) => ({
  name: "",
  email: "",
  setUser: (userData) =>
    set({
      name: userData.name,
      email: userData.email,
    }),
}));