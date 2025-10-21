import { Item } from "@/app/types/item";
import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";

type ItemStore = {
  items: Item[];
  addItem: (item: Item) => void;
  editItem: (editedItem: Item) => void;
  deleteItem: (id: string) => void;
  addAPostToItem: (
    itemId: string,
    post: { id: string; content: string }
  ) => void;
  deletePostFromItem: (itemId: string, postId: string) => void;
};

export const useItemStore = create<ItemStore>()(
  subscribeWithSelector((set) => ({
    items: [],

    addItem: (item: Item) =>
      set((state) => ({
        items: [...state.items, item],
      })),

    editItem: (editedItem: Item) =>
      set((state) => ({
        items: state.items.map((item) =>
          item.id === editedItem.id ? editedItem : item
        ),
      })),

    deleteItem: (id: string) =>
      set((state) => ({
        items: state.items.filter((item) => item.id !== id),
      })),

    addAPostToItem: (itemId: string, post: { id: string; content: string }) =>
      set((state) => ({
        items: state.items.map((item) =>
          item.id === itemId
            ? {
                ...item,
                posts: item.posts ? [...item.posts, post] : [post],
              }
            : item
        ),
      })),

    deletePostFromItem: (itemId: string, postId: string) =>
      set((state) => ({
        items: state.items.map((item) =>
          item.id === itemId
            ? {
                ...item,
                posts: item.posts
                  ? item.posts.filter((post) => post.id !== postId)
                  : [],
              }
            : item
        ),
      })),
  }))
);

const saveItems = (items: Item[]) => {
  fetch("/api/fileSystem", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ items }),
  }).catch((err) => {
    console.error("Error saving items:", err);
  });
};

useItemStore.subscribe((state) => state.items, saveItems);

export default useItemStore;
