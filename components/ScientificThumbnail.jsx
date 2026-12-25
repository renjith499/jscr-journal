"use client";

import { useState } from "react";

export function ScientificThumbnail({ compact = false, src = "", alt = "Article figure" }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) return <div className="journal-image-unavailable">Figure unavailable</div>;
  return (
    <div className={`journal-scientific-image ${compact ? "journal-scientific-image-compact" : ""}`}>
      <img src={src} alt={alt} onError={() => setFailed(true)} />
    </div>
  );
}
