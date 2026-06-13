"use client";

import type { PageData } from "@/data/pages";
import { PageContentRenderer } from "@/components/spread/PageContentRenderer";
import { getImageAsset } from "@/data/assets/images";

interface SinglePageViewProps {
  page: PageData;
}

export function SinglePageView({ page }: SinglePageViewProps) {
  if (page.imageAssetId) {
    const asset = getImageAsset(page.imageAssetId);
    if (!asset) {
      return (
        <div className="flex h-full w-full items-center justify-center text-sm text-gray-500">
          Cover image not found
        </div>
      );
    }

    return (
      <img
        src={asset.path}
        alt="Beast Academy Science cover"
        className="h-auto w-full object-contain"
        draggable={false}
      />
    );
  }

  if (page.blocks?.length) {
    return (
      <PageContentRenderer
        blocks={page.blocks}
        spreadId={page.id}
        layout={page.layout}
        section={page.section}
      />
    );
  }

  return null;
}
