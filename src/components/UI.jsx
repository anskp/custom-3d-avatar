import { PHOTO_POSES, UI_MODES, useConfiguratorStore } from "../store";

const CATEGORY_ICONS = {
  Head: "face_3",
  Hair: "content_cut",
  Eyebrows: "brush",
  Eyes: "visibility",
  Nose: "sick",
  Face: "sentiment_satisfied",
  "Facial Hair": "face_6",
  Top: "checkroom",
  Bottom: "work",
  Shoes: "directions_walk",
  Hat: "travel_explore",
  Glasses: "eyeglasses",
  Earring: "diamond",
  Bow: "emoji_emotions",
};

const CARD_COLORS = ["#1f2937", "#111827", "#0f172a", "#1e1b4b", "#312e81", "#3730a3"];

const CategoriesSidebar = () => {
  const categories = useConfiguratorStore((state) => state.categories);
  const currentCategory = useConfiguratorStore((state) => state.currentCategory);
  const setCurrentCategory = useConfiguratorStore((state) => state.setCurrentCategory);

  return (
    <aside className="pointer-events-auto flex h-full flex-col justify-start border-r border-white/10 bg-black/10 backdrop-blur-md p-3 rounded-xl min-w-[64px]">
      <div className="flex flex-col gap-2 overflow-y-auto">
        {categories.map((category) => {
          const isActive = currentCategory?.name === category.name;
          const icon = CATEGORY_ICONS[category.name] || "category";
          return (
            <button
              key={category.id}
              onClick={() => setCurrentCategory(category)}
              className={`flex items-center justify-center size-11 rounded-full transition-colors duration-150 ${
                isActive ? "text-white bg-white/10" : "text-white/60 hover:text-white hover:bg-white/5"
              }`}
              title={category.name}
            >
              <span className="material-symbols-outlined text-2xl">{icon}</span>
            </button>
          );
        })}
      </div>
    </aside>
  );
};

const PosesBox = () => {
  const curPose = useConfiguratorStore((state) => state.pose);
  const setPose = useConfiguratorStore((state) => state.setPose);
  return (
    <div className="pointer-events-auto md:rounded-t-lg bg-gradient-to-br from-black/30 to-indigo-900/20  backdrop-blur-sm drop-shadow-md flex p-6 gap-3 overflow-x-auto noscrollbar">
      {Object.keys(PHOTO_POSES).map((pose) => (
        <button
          className={`transition-colors duration-200 font-medium flex-shrink-0 border-b ${
            curPose === PHOTO_POSES[pose]
              ? "text-white shadow-purple-100 border-b-white"
              : "text-gray-200 hover:text-gray-100 border-b-transparent"
          }
       `}
          onClick={() => setPose(PHOTO_POSES[pose])}
        >
          {pose}
        </button>
      ))}
    </div>
  );
};

const AssetsBox = () => {
  const { currentCategory, changeAsset, customization, lockedGroups } = useConfiguratorStore();

  return (
    <div className="pointer-events-auto space-y-6">
      {lockedGroups[currentCategory?.name] && (
        <p className="text-red-400">
          Asset is hidden by{" "}
          {lockedGroups[currentCategory.name]
            .map((asset) => `${asset.name} (${asset.categoryName})`)
            .join(", ")}
        </p>
      )}

      <div className="grid grid-cols-2 gap-4">
        {currentCategory?.removable && (
          <button
            onClick={() => changeAsset(currentCategory.name, null)}
            className={`aspect-square rounded-xl border-2 border-dashed border-white/20 flex items-center justify-center text-white/60 hover:border-white/50 transition`}
          >
            None
          </button>
        )}
        {currentCategory?.assets.map((asset, index) => {
          const active = customization[currentCategory.name]?.asset?.id === asset.id;
          return (
            <button
              key={asset.id}
              onClick={() => changeAsset(currentCategory.name, asset)}
              className={`aspect-square rounded-xl overflow-hidden border-2 transition relative group ${
                active ? "border-[#53d22d]" : "border-transparent hover:border-white/40"
              }`}
              title={asset.name}
              style={{ backgroundColor: CARD_COLORS[index % CARD_COLORS.length] }}
            >
              <img
                className="object-cover w-full h-full"
                src={asset.thumbnail || asset.url}
                alt={asset.name}
                onError={(e) => {
                  e.target.style.display = "none";
                }}
              />
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition" />
              <div className="absolute bottom-0 inset-x-0 bg-black/60 text-white text-xs font-semibold px-2 py-1 text-left">
                {asset.name}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

const ActionButtons = () => {
  const randomize = useConfiguratorStore((state) => state.randomize);
  const screenshot = useConfiguratorStore((state) => state.screenshot);
  const download = useConfiguratorStore((state) => state.download);
  return (
    <div className="flex items-center gap-2 pointer-events-auto">
      <button
        onClick={randomize}
        className="flex items-center justify-center rounded-full h-10 px-4 bg-white/10 text-white text-sm font-bold gap-1"
        title="Randomize"
      >
        <span className="material-symbols-outlined text-lg">shuffle</span>
        Randomize
      </button>
      <button className="flex items-center justify-center rounded-full h-10 px-4 bg-[#53d22d] text-[#131712] text-sm font-bold">
        Save/Export
      </button>
      <button className="flex items-center justify-center rounded-full h-10 px-3 bg-white/10 text-white">
        <span className="material-symbols-outlined text-lg">undo</span>
      </button>
      <button className="flex items-center justify-center rounded-full h-10 px-3 bg-white/10 text-white">
        <span className="material-symbols-outlined text-lg">redo</span>
      </button>
      <button
        onClick={screenshot}
        className="hidden md:flex items-center justify-center rounded-full h-10 px-3 bg-white/10 text-white"
      >
        <span className="material-symbols-outlined text-lg">photo_camera</span>
      </button>
      <button
        onClick={download}
        className="hidden md:flex items-center justify-center rounded-full h-10 px-3 bg-white/10 text-white"
      >
        <span className="material-symbols-outlined text-lg">download</span>
      </button>
    </div>
  );
};

export const UI = () => {
  const currentCategory = useConfiguratorStore((state) => state.currentCategory);
  const customization = useConfiguratorStore((state) => state.customization);
  const mode = useConfiguratorStore((state) => state.mode);
  const setMode = useConfiguratorStore((state) => state.setMode);
  const loading = useConfiguratorStore((state) => state.loading);

  return (
    <main className="pointer-events-none fixed z-10 inset-0 select-none">
      <div
        className={`absolute inset-0 bg-black z-10 pointer-events-none flex items-center justify-center transition-opacity duration-700 ${
          loading ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="w-40 h-12 rounded-lg bg-white/10 animate-pulse" />
      </div>

      <div className="h-full w-full flex flex-col">
        {/* Header */}
        <header className="pointer-events-auto flex items-center justify-between border-b border-white/10 bg-black/40 backdrop-blur-md px-6 py-3">
          <h2 className="text-lg font-bold text-white">3D Character Customization</h2>
          <ActionButtons />
        </header>

        {/* Body */}
        <div className="flex flex-1 overflow-hidden">
          {mode === UI_MODES.CUSTOMIZE && (
            <>
              <CategoriesSidebar />
            <section className="pointer-events-auto w-[360px] md:w-[420px] flex-shrink-0 border-r border-white/10 bg-black/30 backdrop-blur-md overflow-y-auto noscrollbar">
                <div className="p-4 md:p-6 space-y-6">
                  <h2 className="text-white text-2xl font-bold leading-tight tracking-tight">
                    {currentCategory?.name || "Category"}
                  </h2>

                  {currentCategory?.expand?.colorPalette?.colors?.length > 0 &&
                    customization[currentCategory.name] && (
                      <div className="space-y-3">
                        <p className="text-sm text-white/80 font-medium">Color</p>
                        <ColorPicker />
                      </div>
                    )}

                  <AssetsBox />
                </div>
              </section>
            </>
          )}

          {mode === UI_MODES.PHOTO && (
            <div className="pointer-events-auto absolute left-1/2 -translate-x-1/2 top-16">
              <PosesBox />
            </div>
          )}

          <div className="flex-1 pointer-events-none" />
        </div>

        {/* Mode switcher (optional) */}
        <div className="pointer-events-auto absolute bottom-6 left-1/2 -translate-x-1/2 flex bg-white/10 backdrop-blur-md rounded-full overflow-hidden border border-white/20">
          <button
            className={`px-4 py-3 text-sm font-semibold ${
              mode === UI_MODES.CUSTOMIZE
                ? "bg-[#53d22d]/80 text-black"
                : "text-white hover:bg-white/10"
            }`}
            onClick={() => setMode(UI_MODES.CUSTOMIZE)}
          >
            Customize
          </button>
          <button
            className={`px-4 py-3 text-sm font-semibold ${
              mode === UI_MODES.PHOTO ? "bg-[#53d22d]/80 text-black" : "text-white hover:bg-white/10"
            }`}
            onClick={() => setMode(UI_MODES.PHOTO)}
          >
            Photo booth
          </button>
        </div>
      </div>
    </main>
  );
};

const ColorPicker = () => {
  const updateColor = useConfiguratorStore((state) => state.updateColor);
  const currentCategory = useConfiguratorStore((state) => state.currentCategory);
  const customization = useConfiguratorStore((state) => state.customization);

  const paletteColors = currentCategory?.expand?.colorPalette?.colors || [];
  if (!paletteColors.length) return null;

  const selectedColor = customization[currentCategory.name]?.color;

  return (
    <div className="pointer-events-auto flex flex-wrap items-center gap-2">
      {paletteColors.map((color, index) => (
        <button
          key={`${index}-${color}`}
          className={`size-9 rounded-full border-2 transition ${
            selectedColor === color
              ? "border-[#53d22d] ring-2 ring-[#53d22d]/40"
              : "border-transparent"
          }`}
          style={{ backgroundColor: color }}
          onClick={() => updateColor(color)}
          title={color}
        />
      ))}
      <button className="size-9 rounded-full border-2 border-dashed border-white/30 flex items-center justify-center text-white/60">
        +
      </button>
    </div>
  );
};

