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

export const motionPage00: PageData = {
  id: "motion-page00",
  section: "motion",
  layout: "split-intro",
  blocks: [
    {
      id: "left-panel-bg",
      type: "raw",
      html: '<div style="width:100%;height:100%;background-color:#4a8ecc"></div>',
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
      html: '<div style="font-family:var(--font-header);font-size:1.5rem;line-height:1;color:#ffffff;letter-spacing:0.05em">UNIT 1:</div>',
      position: { ...LEFT_CONTENT, top: 5 },
    },
    {
      id: "left-unit-title",
      type: "raw",
      html: '<div style="font-family:var(--font-header);font-size:3rem;line-height:1;color:#ffffff;letter-spacing:0.05em">MOTION</div>',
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
            <div style="display:flex;justify-content:space-between;gap:8px"><span>1: Predictions</span><span>12</span></div>
            <div style="display:flex;justify-content:space-between;gap:8px"><span>2: Evidence</span><span>32</span></div>
            <div style="display:flex;justify-content:space-between;gap:8px"><span>3: Cause and Effect</span><span>50</span></div>
            <div style="display:flex;justify-content:space-between;gap:8px"><span>4: Engineering</span><span>70</span></div>
          </div>
        </div>
      `,
      position: { ...LEFT_CONTENT, top: TOC_HEADER_TOP },
    },
    {
      id: "left-intro",
      type: "paragraph",
      text: "The world around us is full of things that move, slide, fall, bounce, sway, tip, and turn in predictable ways. In this unit, we investigate objects in motion.",
      font: "roboto-slab",
      color: "white",
      fontSize: "sm",
      position: { ...LEFT_CONTENT, top: 68 },
    },
    {
      id: "right-series",
      type: "raw",
      html: '<div style="font-family:var(--font-header);font-size:1.5rem;line-height:1;color:#0e3465;letter-spacing:0.05em">MOTION</div>',
      position: { ...RIGHT_CONTENT, top: 5 },
    },
    {
      id: "right-chapter-label",
      type: "paragraph",
      text: "CHAPTER 1:",
      font: "bebas",
      color: "dark-blue",
      fontSize: "base",
      position: { ...RIGHT_CONTENT, top: 9 },
    },
    {
      id: "right-chapter-title",
      type: "paragraph",
      text: "Predictions",
      font: "roboto-slab",
      color: "dark-blue",
      fontSize: "sm",
      position: { ...RIGHT_CONTENT, top: 13 },
    },
    {
      id: "right-divider",
      type: "raw",
      html: '<hr style="border:none;border-top:1px solid #0e3465;margin:0;" />',
      position: { ...RIGHT_CONTENT, top: HEADER_DIVIDER_TOP },
    },
    {
      id: "right-toc",
      type: "raw",
      html: `
        <div style="font-family:var(--font-body);font-size:12px;line-height:1.375;color:#0e3465">
          <div style="display:flex;justify-content:space-between;margin-bottom:8px;font-weight:600;text-transform:uppercase;letter-spacing:0.05em">
            <span>Activity</span>
            <span>Page</span>
          </div>
          <div style="display:flex;flex-direction:column;gap:6px">
            <div style="display:flex;justify-content:space-between;gap:8px"><span>Introduction</span><span>13</span></div>
            <div style="display:flex;justify-content:space-between;gap:8px"><span>Predictions</span><span>14</span></div>
            <div style="display:flex;justify-content:space-between;gap:8px"><span>Target Lab</span><span>20</span></div>
            <div style="display:flex;justify-content:space-between;gap:8px"><span>Watch and Learn</span><span>26</span></div>
          </div>
        </div>
      `,
      position: { ...RIGHT_CONTENT, top: TOC_HEADER_TOP },
    },
    {
      id: "right-body",
      type: "raw",
      html: `
        <div style="font-family:var(--font-body);font-size:12px;line-height:1.375;color:#0e3465;display:flex;flex-direction:column;gap:8px">
          <p style="margin:0">Have you ever seen an object that was about to fall and caught it just in time? How did you know where it was going to fall? You made a prediction without even thinking about it!</p>
          <p style="margin:0">Watching objects in motion helps us see patterns that help us know how objects will move.</p>
          <p style="margin:0">By the end of this chapter, you should be comfortable making predictions about objects in motion, and you should know more about why some things are harder to predict than others.</p>
        </div>
      `,
      position: { ...RIGHT_CONTENT, top: 52 },
    },
  ],
};
