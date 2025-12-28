import { create } from "zustand";
import { persist } from "zustand/middleware";

/* ===== TYPES ===== */
export interface Contact {
  id: number;
  email: string;
  message: string;
  createdAt: string;
}

interface ContactState {
  contacts: Contact[];
  addContact: (data: Omit<Contact, "id" | "createdAt">) => void;
}

/* ===== STORE ===== */
export const useContactStore = create<ContactState>()(
  persist(
    (set) => ({
      contacts: [],

      addContact: (data) =>
        set((state) => ({
          contacts: [
            ...state.contacts,
            {
              id: Date.now(),
              createdAt: new Date().toISOString(),
              ...data,
            },
          ],
        })),
    }),
    {
      name: "contact-storage",
    }
  )
);
