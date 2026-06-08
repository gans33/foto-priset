import type { TemplateState } from "../types";
import {
  HorizontalSplit,
  VerticalSplit,
  SettingsOverlay,
  CarouselCover,
  RecipeCard,
  StoryTutorial,
  LandscapeWide,
  LandscapeRecipe,
  LandscapeComparison,
  LandscapeSplit,
} from "./all";

export type TemplateDef = {
  id: string;
  name: string;
  description: string;
  preview: string;
  bestFor: "square" | "portrait" | "story" | "landscape" | "any";
  render: (s: TemplateState) => React.ReactElement;
};

export const templates: TemplateDef[] = [
  {
    id: "horizontal",
    name: "Before / After Split",
    description: "Kedua foto atas-bawah, settings di bawahnya. Klasik.",
    preview: "▤",
    bestFor: "portrait",
    render: (s) => <HorizontalSplit s={s} />,
  },
  {
    id: "vertical",
    name: "Side by Side",
    description: "Before | After bersebelahan dengan judul besar.",
    preview: "◫",
    bestFor: "portrait",
    render: (s) => <VerticalSplit s={s} />,
  },
  {
    id: "overlay",
    name: "Settings Overlay",
    description: "After fullscreen dengan kartu settings transparan.",
    preview: "◈",
    bestFor: "portrait",
    render: (s) => <SettingsOverlay s={s} />,
  },
  {
    id: "carousel",
    name: "Carousel Cover",
    description: "Cover slide untuk carousel multi-step.",
    preview: "❧",
    bestFor: "square",
    render: (s) => <CarouselCover s={s} />,
  },
  {
    id: "recipe",
    name: "Recipe Card",
    description: "After foto + kartu resep lengkap di samping.",
    preview: "▣",
    bestFor: "square",
    render: (s) => <RecipeCard s={s} />,
  },
  {
    id: "story",
    name: "Story Tutorial",
    description: "9:16 vertikal untuk IG Story / Reels cover.",
    preview: "▯",
    bestFor: "story",
    render: (s) => <StoryTutorial s={s} />,
  },
  {
    id: "landscape-wide",
    name: "Landscape Split",
    description: "Before/After 16:9 lebar dengan settings strip.",
    preview: "▬",
    bestFor: "landscape",
    render: (s) => <LandscapeWide s={s} />,
  },
  {
    id: "landscape-recipe",
    name: "Landscape Recipe",
    description: "After full bg + before mini + settings bar bawah.",
    preview: "◫",
    bestFor: "landscape",
    render: (s) => <LandscapeRecipe s={s} />,
  },
  {
    id: "landscape-compare",
    name: "Landscape Compare",
    description: "Before | After berdampingan dengan title overlay.",
    preview: "◭",
    bestFor: "landscape",
    render: (s) => <LandscapeComparison s={s} />,
  },
  {
    id: "landscape-stack",
    name: "Landscape Stack",
    description: "Before atas & After bawah dengan settings panel.",
    preview: "▥",
    bestFor: "landscape",
    render: (s) => <LandscapeSplit s={s} />,
  },
];
