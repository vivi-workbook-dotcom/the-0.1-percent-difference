import { useEffect } from "react";
import { useLocation } from "react-router";

// On navigation, jump to the #section in the URL, or to the top of the new page.
export function ScrollManager() {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    const target = hash ? document.getElementById(hash.slice(1)) : null;
    if (target) target.scrollIntoView({ behavior: "smooth" });
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash, key]);

  return null;
}
