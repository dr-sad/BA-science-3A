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
/** Green text on the right column. */
const RIGHT_TEXT = "#007e6c";

export const survivalPage00: PageData = {
  id: "survival-page00",
  section: "survival",
  layout: "split-intro",
  blocks: [
    {
      id: "left-panel-bg",
      type: "raw",
      html: '<div style="width:100%;height:100%;background-color:#36ae71"></div>',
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
      html: '<div style="font-family:var(--font-header);font-size:1.5rem;line-height:1;color:#ffffff;letter-spacing:0.05em">UNIT 3:</div>',
      position: { ...LEFT_CONTENT, top: 5 },
    },
    {
      id: "left-unit-title",
      type: "raw",
      html: '<div style="font-family:var(--font-header);font-size:3rem;line-height:1;color:#ffffff;letter-spacing:0.05em">SURVIVAL</div>',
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
            <div style="display:flex;justify-content:space-between;gap:8px"><span>11: Habitats</span><span>196</span></div>
            <div style="display:flex;justify-content:space-between;gap:8px"><span>12: Competition</span><span>216</span></div>
            <div style="display:flex;justify-content:space-between;gap:8px"><span>13: Adaptations</span><span>234</span></div>
            <div style="display:flex;justify-content:space-between;gap:8px"><span>14: Feeding</span><span>254</span></div>
            <div style="display:flex;justify-content:space-between;gap:8px"><span>15: Protection</span><span>273</span></div>
            <div style="display:flex;justify-content:space-between;gap:8px"><span>16: Cooperation</span><span>292</span></div>
          </div>
        </div>
      `,
      position: { ...LEFT_CONTENT, top: TOC_HEADER_TOP },
    },
    {
      id: "left-intro",
      type: "paragraph",
      text: "What does it mean to stay alive, or survive, in nature? In the next six chapters, we will explore how living things overcome the challenges they face to stay alive.",
      font: "roboto-slab",
      color: "white",
      fontSize: "sm",
      position: { ...LEFT_CONTENT, top: 68 },
    },
    {
      id: "right-series",
      type: "raw",
      html: `<div style="font-family:var(--font-header);font-size:1.5rem;line-height:1;color:${RIGHT_TEXT};letter-spacing:0.05em">SURVIVAL</div>`,
      position: { ...RIGHT_CONTENT, top: 5 },
    },
    {
      id: "right-chapter-label",
      type: "raw",
      html: `<div style="font-family:var(--font-header);font-size:1rem;line-height:1;color:${RIGHT_TEXT};letter-spacing:0.05em">CHAPTER 11:</div>`,
      position: { ...RIGHT_CONTENT, top: 9 },
    },
    {
      id: "right-chapter-title",
      type: "raw",
      html: `<div style="font-family:var(--font-body);font-size:14px;line-height:1.375;color:${RIGHT_TEXT}">Habitats</div>`,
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
            <div style="display:flex;justify-content:space-between;gap:8px"><span>Introduction</span><span>197</span></div>
            <div style="display:flex;justify-content:space-between;gap:8px"><span>Habitable</span><span>198</span></div>
            <div style="display:flex;justify-content:space-between;gap:8px"><span>Habitats</span><span>204</span></div>
            <div style="display:flex;justify-content:space-between;gap:8px"><span>Food Webs</span><span>206</span></div>
            <div style="display:flex;justify-content:space-between;gap:8px"><span>Cause and Effect</span><span>210</span></div>
            <div style="display:flex;justify-content:space-between;gap:8px"><span>Pyramid Puzzles</span><span>212</span></div>
            <div style="display:flex;justify-content:space-between;gap:8px"><span>Review</span><span>214</span></div>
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
          <p style="margin:0">In the previous unit, we explored some of the reasons that different parts of the world have unique weather patterns, or climates.</p>
          <p style="margin:0">How does the weather affect the foods and kinds of animals living in a location? Why do animals and plants from different regions look and behave differently?</p>
          <p style="margin:0">By the end of this chapter, you will discover some of the reasons living things experience different challenges depending on where they live in the world.</p>
        </div>
      `,
      position: { ...RIGHT_CONTENT, top: 52 },
    },
  ],
};
