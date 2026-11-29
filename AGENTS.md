# Architecture rules

- Keep dashboard theme state in the index route and apply its document attribute after hydration; shared CSS tokens and the map tile style follow that state to keep both views consistent without browser access during SSR.