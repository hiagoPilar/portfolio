// store/windows.js
import { create } from "zustand";

export const useWindowsStore = create((set, get) => ({
  // Estado: array de janelas abertas
  windows: [],

  // Ações:

  // Abrir uma janela
  openWindow: (windowName) =>
    set((state) => ({
      windows: [...state.windows, windowName],
    })),

  // Fechar uma janela
  closeWindow: (windowName) =>
    set((state) => ({
      windows: state.windows.filter((w) => w !== windowName),
    })),

  // Fechar todas as janelas
  closeAllWindows: () => set({ windows: [] }),

  // Verificar se uma janela está aberta
  isWindowOpen: (windowName) => get().windows.includes(windowName),

  // Obter todas as janelas abertas
  getOpenWindows: () => get().windows,
}));
