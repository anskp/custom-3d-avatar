import { create } from "zustand";

import { localCategories } from "./localData";
import { MeshStandardMaterial } from "three";
import { randInt } from "three/src/math/MathUtils.js";

const NON_COLOR_CATEGORIES = ["Face", "Eyes", "Nose"];

export const PHOTO_POSES = {
  Idle: "Idle",
  Chill: "Chill",
  Cool: "Cool",
  Punch: "Punch",
  Ninja: "Ninja",
  King: "King",
  Busy: "Busy",
};

export const UI_MODES = {
  PHOTO: "photo",
  CUSTOMIZE: "customize",
};

export const useConfiguratorStore = create((set, get) => ({
  loading: true,
  mode: UI_MODES.CUSTOMIZE,
  setMode: (mode) => {
    set({ mode });
    if (mode === UI_MODES.CUSTOMIZE) {
      set({ pose: PHOTO_POSES.Idle });
    }
  },
  pose: PHOTO_POSES.Idle,
  setPose: (pose) => set({ pose }),
  categories: [],
  currentCategory: null,
  assets: [],
  lockedGroups: {},
  skin: new MeshStandardMaterial({ color: 0xf5c6a5, roughness: 1 }),
  customization: {},
  download: () => {},
  setDownload: (download) => set({ download }),
  screenshot: () => {},
  setScreenshot: (screenshot) => set({ screenshot }),
  updateColor: (color) => {
    set((state) => ({
      customization: {
        ...state.customization,
        [state.currentCategory.name]: {
          ...state.customization[state.currentCategory.name],
          color,
        },
        ...(state.currentCategory.name === "Head"
          ? NON_COLOR_CATEGORIES.reduce((acc, cat) => {
              if (state.customization[cat]) {
                acc[cat] = {
                  ...state.customization[cat],
                  color,
                };
              }
              return acc;
            }, {})
          : {}),
      },
    }));
    if (get().currentCategory.name === "Head") {
      get().updateSkin(color);
    }
  },
  updateSkin: (color) => {
    get().skin.color.set(color);
  },
  fetchCategories: async () => {
    const categories = localCategories.map((category) => ({
      ...category,
      assets: category.assets || [],
      expand: category.expand || {},
    }));

    const assets = categories.flatMap((category) => category.assets);
    const customization = {};
    categories.forEach((category) => {
      customization[category.name] = {
        color: category.expand?.colorPalette?.colors?.[0] || "",
      };
      const starting =
        category.assets.find((asset) => asset.id === category.startingAsset) ||
        category.assets[0] ||
        null;
      customization[category.name].asset = starting;
    });

    const headColor = customization["Head"]?.color;
    if (headColor) {
      NON_COLOR_CATEGORIES.forEach((cat) => {
        if (customization[cat]) {
          customization[cat].color = headColor;
        }
      });
    }

    set({
      categories,
      currentCategory: categories[0],
      assets,
      customization,
      loading: false,
    });
    get().applyLockedAssets();
  },
  setCurrentCategory: (category) => set({ currentCategory: category }),
  changeAsset: (category, asset) => {
    set((state) => ({
      customization: {
        ...state.customization,
        [category]: {
          ...state.customization[category],
          asset,
        },
        ...(category === "Top" && asset?.group === "outfit"
          ? {
              Bottom: {
                ...state.customization.Bottom,
                asset: null,
              },
            }
          : {}),
      },
    }));
    get().applyLockedAssets();
  },
  randomize: () => {
    const customization = {};
    get().categories.forEach((category) => {
      let randomAsset = category.assets[randInt(0, category.assets.length - 1)];
      if (category.removable) {
        if (randInt(0, category.assets.length - 1) === 0) {
          randomAsset = null;
        }
      }
      const colors = category.expand?.colorPalette?.colors;
      const randomColor =
        colors && colors.length > 0
          ? colors[randInt(0, colors.length - 1)]
          : null;
      customization[category.name] = {
        asset: randomAsset,
        color: randomColor,
      };
      if (category.name === "Head") {
        get().updateSkin(randomColor);
      }
    });
    const topAsset = customization.Top?.asset;
    if (topAsset?.group === "outfit" && customization.Bottom) {
      customization.Bottom = {
        ...customization.Bottom,
        asset: null,
      };
    }
    const headColor = customization["Head"]?.color;
    if (headColor) {
      NON_COLOR_CATEGORIES.forEach((cat) => {
        if (customization[cat]) {
          customization[cat].color = headColor;
        }
      });
    }
    set({ customization });
    get().applyLockedAssets();
  },

  applyLockedAssets: () => {
    const customization = get().customization;
    const categories = get().categories;
    const lockedGroups = {};

    Object.values(customization).forEach((category) => {
      if (category.asset?.lockedGroups) {
        category.asset.lockedGroups.forEach((group) => {
          const categoryName = categories.find(
            (category) => category.id === group
          ).name;
          if (!lockedGroups[categoryName]) {
            lockedGroups[categoryName] = [];
          }
          const lockingAssetCategoryName = categories.find(
            (cat) => cat.id === category.asset.group
          ).name;
          lockedGroups[categoryName].push({
            name: category.asset.name,
            categoryName: lockingAssetCategoryName,
          });
        });
      }
    });

    set({ lockedGroups });
  },
}));

useConfiguratorStore.getState().fetchCategories();
