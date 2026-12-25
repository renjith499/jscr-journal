"use client";

import { useState } from "react";
import { Check, Share2 } from "lucide-react";

export function ShareArticle({ title, url }) {
  const [message, setMessage] = useState("");
  async function share() {
    try {
      if (navigator.share) {
        await navigator.share({ title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setMessage("Link copied");
    } catch (error) {
      if (error?.name !== "AbortError") setMessage("Copy the article URL from your browser.");
    }
  }
  return <span className="journal-share"><button type="button" className="journal-action-button" onClick={share}>{message === "Link copied" ? <Check size={17} /> : <Share2 size={17} />} Share</button><span role="status" className="text-sm">{message}</span></span>;
}
