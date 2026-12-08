import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

const useProjectStore = create(
  persist(
    (set) => ({
      projectId: null,

      setProjectId: (id) => set({ projectId: id }),

      clearProjectId: () => set({ projectId: null }),
    }),
    {
      name: "project-storage",
      storage: createJSONStorage(() => sessionStorage),
    }
  )
);

export default useProjectStore;