import { Item } from "@/app/types/item";
import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";

type DomainStore = {
  domains: string[];
  addDomain: (domain: string) => void;
};

export const useDomainStore = create<DomainStore>()(
  subscribeWithSelector((set) => ({
    domains: [],
    addDomain: (domain) =>
      set((state) => ({ domains: [...state.domains, domain] })),
  }))
);

const saveDomain = (domains: string[]) => {
  fetch("/api/fileSystem/domains", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ domains }),
  }).catch((err) => {
    console.error("Error saving domains:", err);
  });
};

useDomainStore.subscribe((state) => state.domains, saveDomain);

export default useDomainStore;
