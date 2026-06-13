import type { PageData } from "./types";

/** Left column fill; all text in this column is white. */
const LEFT_COLUMN = { left: 0, top: 0, width: 50, height: 100 } as const;
const LEFT_CONTENT = { left: 6, width: 38 } as const;
const RIGHT_COLUMN = { left: 50, top: 0, width: 50, height: 100 } as const;
const RIGHT_CONTENT = { left: 54, width: 40 } as const;
/** Shared row for the horizontal rules below the header blocks. */
const HEADER_DIVIDER_TOP = 17;
/** Shared row for the Chapters/Activity table headers. */
const TOC_HEADER_TOP = 20;
/** Dark purple text on the right column. */
const RIGHT_TEXT = "#62497f";

export const weatherPage00: PageData = {
  id: "weather-page00",
  section: "weather",
  layout: "split-intro",
  blocks: [
    {
      id: "left-panel-bg",
      type: "raw",
      html: '<div style="width:100%;height:100%;background-color:#9474b4"></div>',
      position: { ...LEFT_COLUMN },
    },
    {
      id: "right-panel-bg",
      type: "raw",
      html: '<div style="width:100%;height:100%;background-color:#ffffff"></div>',
      position: { ...RIGHT_COLUMN },
    },
    {
      id: "left-unit-label",
      type: "raw",
      html: '<div style="font-family:var(--font-header);font-size:1.5rem;line-height:1;color:#ffffff;letter-spacing:0.05em">UNIT 2:</div>',
      position: { ...LEFT_CONTENT, top: 5 },
    },
    {
      id: "left-unit-title",
      type: "raw",
      html: '<div style="font-family:var(--font-header);font-size:3rem;line-height:1;color:#ffffff;letter-spacing:0.05em">WEATHER</div>',
      position: { ...LEFT_CONTENT, top: 9 },
    },
    {
      id: "left-divider",
      type: "raw",
      html: '<hr style="border:none;border-top:1px solid #ffffff;margin:0;" />',
      position: { ...LEFT_CONTENT, top: HEADER_DIVIDER_TOP },
    },
    {
      id: "left-toc",
      type: "raw",
      html: `
        <div style="font-family:var(--font-body);font-size:12px;line-height:1.375;color:#ffffff">
          <div style="display:flex;justify-content:space-between;margin-bottom:8px;font-weight:600;text-transform:uppercase;letter-spacing:0.05em">
            <span>Chapters</span>
            <span>Page</span>
          </div>
          <div style="display:flex;flex-direction:column;gap:6px">
            <div style="display:flex;justify-content:space-between;gap:8px"><span>5: Temperature and Precipitation</span><span>86</span></div>
            <div style="display:flex;justify-content:space-between;gap:8px"><span>6: Weather Graphs</span><span>106</span></div>
            <div style="display:flex;justify-content:space-between;gap:8px"><span>7: Day Length</span><span>124</span></div>
            <div style="display:flex;justify-content:space-between;gap:8px"><span>8: Sun Angle</span><span>142</span></div>
            <div style="display:flex;justify-content:space-between;gap:8px"><span>9: The Atmosphere</span><span>158</span></div>
            <div style="display:flex;justify-content:space-between;gap:8px"><span>10: Wind</span><span>176</span></div>
          </div>
        </div>
      `,
      position: { ...LEFT_CONTENT, top: TOC_HEADER_TOP },
    },
    {
      id: "left-intro",
      type: "paragraph",
      text: "Weather is how the air around us feels right now. In this chapter we explore patterns and differences in weather around the globe and learn some of the causes of these differences.",
      font: "roboto-slab",
      color: "white",
      fontSize: "sm",
      position: { ...LEFT_CONTENT, top: 68 },
    },
    {
      id: "right-series",
      type: "raw",
      html: `<div style="font-family:var(--font-header);font-size:1.5rem;line-height:1;color:${RIGHT_TEXT};letter-spacing:0.05em">WEATHER</div>`,
      position: { ...RIGHT_CONTENT, top: 5 },
    },
    {
      id: "right-chapter-label",
      type: "paragraph",
      text: "CHAPTER 5:",
      font: "bebas",
      color: "purple",
      fontSize: "base",
      position: { ...RIGHT_CONTENT, top: 9 },
    },
    {
      id: "right-chapter-title",
      type: "paragraph",
      text: "Temperature & Precipitation",
      font: "roboto-slab",
      color: "purple",
      fontSize: "sm",
      position: { ...RIGHT_CONTENT, top: 13 },
    },
    {
      id: "right-divider",
      type: "raw",
      html: `<hr style="border:none;border-top:1px solid ${RIGHT_TEXT};margin:0;" />`,
      position: { ...RIGHT_CONTENT, top: HEADER_DIVIDER_TOP },
    },
    {
      id: "right-toc",
      type: "raw",
      html: `
        <div style="font-family:var(--font-body);font-size:12px;line-height:1.375;color:${RIGHT_TEXT}">
          <div style="display:flex;justify-content:space-between;margin-bottom:8px;font-weight:600;text-transform:uppercase;letter-spacing:0.05em">
            <span>Activity</span>
            <span>Page</span>
          </div>
          <div style="display:flex;flex-direction:column;gap:6px">
            <div style="display:flex;justify-content:space-between;gap:8px"><span>Introduction</span><span>87</span></div>
            <div style="display:flex;justify-content:space-between;gap:8px"><span>Temperature</span><span>88</span></div>
            <div style="display:flex;justify-content:space-between;gap:8px"><span>Precipitation</span><span>94</span></div>
            <div style="display:flex;justify-content:space-between;gap:8px"><span>Flood Demo</span><span>98</span></div>
            <div style="display:flex;justify-content:space-between;gap:8px"><span>Collecting Rain</span><span>102</span></div>
            <div style="display:flex;justify-content:space-between;gap:8px"><span>Frozen Precipitation</span><span>104</span></div>
          </div>
        </div>
      `,
      position: { ...RIGHT_CONTENT, top: TOC_HEADER_TOP },
    },
    {
      id: "right-body",
      type: "raw",
      html: `
        <div style="font-family:var(--font-body);font-size:12px;line-height:1.375;color:${RIGHT_TEXT};display:flex;flex-direction:column;gap:8px">
          <p style="margin:0">Is 15°C a comfortable outdoor temperature?</p>
          <p style="margin:0">Is 3 centimeters a lot of rain for one day?</p>
          <p style="margin:0">The answers to these questions probably depend on where you live and what you're used to.</p>
          <p style="margin:0">Temperature and precipitation are two common ways to describe the weather around us.</p>
          <p style="margin:0">By the end of this chapter you should know how temperature and precipitation are measured and what these measurements mean.</p>
        </div>
      `,
      position: { ...RIGHT_CONTENT, top: 52 },
    },
  ],
};
