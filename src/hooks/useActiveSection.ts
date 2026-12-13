import { useEffect, useState } from "react";

/** Returns the id of the section currently being read. */
export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    function update() {
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;

      // The last section whose top has passed the upper 40% of the screen.
      const current = atBottom
        ? ids[ids.length - 1]
        : ids.findLast((id) => {
            const top = document.getElementById(id)?.getBoundingClientRect().top;
            return top !== undefined && top <= window.innerHeight * 0.4;
          });

      setActive(current ?? ids[0]);
    }

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [ids]);

  return active;
}
