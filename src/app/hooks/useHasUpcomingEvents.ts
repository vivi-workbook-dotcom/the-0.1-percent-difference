import { useEffect, useState } from "react";

/**
 * False until we know there is something to show. If the check itself fails,
 * returns true so that a real event is never hidden by an outage.
 */
export function useHasUpcomingEvents() {
  const [upcoming, setUpcoming] = useState(false);

  useEffect(() => {
    fetch("/api/upcoming-events")
      .then((response) => response.json())
      .then((data) => setUpcoming(data.upcoming !== false))
      .catch(() => setUpcoming(true));
  }, []);

  return upcoming;
}
