import { useEffect } from "react";

// প্রতিটা পেজের ট্যাব title বদলায়
export default function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | Quiet Hours (Demo)` : "Quiet Hours (Demo) | A magazine for slow weekends";
  }, [title]);
}
