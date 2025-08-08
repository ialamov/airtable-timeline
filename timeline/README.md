# Timeline Component — Implementation Notes

## What I like about this implementation
- **Clear separation of concerns:** parsing/scales (`timeScale`), layout (`assignLanes`), positioning (`prepareTimelineData`), and UI components (`Axis`, `Lane`, `Timeline`) are kept in separate modules.
- **Deterministic lane compaction:** the greedy algorithm with `<=` boundaries avoids false overlaps while keeping the lane count minimal.
- **Responsive by default:** width is derived from a `ResizeObserver` hook, with no hardcoded magic numbers.
- **Good developer experience:** the `band(start, end)` function abstracts pixel math; items receive `{ left, width, lane }` and don’t need to handle date calculations directly.

## What I’d change if doing it again
- **Use a date library** (`date-fns` or `dayjs` with UTC) to simplify date math and avoid timezone edge cases.
- **Smarter tick generation:** support month/quarter/year ticks with locale formatting and collision avoidance.
- **Virtualization for large datasets:** render only what’s visible; measure performance with 10k+ items.
- **Accessibility and keyboard interactions:** focus management, ARIA roles, resize/move via keyboard, and improved contrast.
- **Styling system:** migrate to CSS variables or Tailwind tokens for easier theming (light/dark) and consistent design.

## How I made design decisions
- **API-first:** started with the data flow (`items -> lanes -> pixels -> DOM`) so UI components remain simple and testable.
- **Greedy layout:** chose the classic interval partitioning approach for lane assignment—simple, O(n log n) with sorting, and effective in practice.
- **Minimal abstractions:** introduced only two core primitives—`assignLanes(items)` and `createTimeScale(items, width)`—so features like zoom and drag can be added without refactoring the core.
- **External inspiration:** looked at patterns from common Gantt/timeline libraries (compact lanes, fixed-height rows, adaptive ticks) and kept the minimum feature set required to solve the problem without locking into a specific framework.

## How I would test this with more time
### Unit tests
- `assignLanes`: overlapping intervals, back-to-back (`end == next.start`), identical intervals, long vs short items, and stability with sorted/unsorted input.
- `timeScale`: domain calculation, `x()` monotonicity, `invert(x(d)) ≈ d`, minimum width handling (`minItemPx`), and tick spacing across day/week/month spans.
  
### Integration tests (DOM)
- Render a fixed dataset and assert computed styles: items are in the correct lane container with no overlap (`right(A) <= left(B)` in the same lane).
- Responsive behavior: resize the container and verify items/ticks reposition correctly.

### Accessibility
- Run `axe`/Testing Library checks for color contrast, focusability, and ARIA labels on the axis and items.

### Visual regression
- Create Storybook stories for small/medium/large spans and per-locale labels; use Percy/Chromatic for snapshot comparisons.

### Performance
- Benchmark render time with 1k/5k/10k items; ensure no quadratic bottlenecks and controlled memory usage.

### Interaction (if implemented)
- End-to-end tests (Playwright) for drag/resize: verify pixel delta → date delta mapping, snapping to days, and bounds clamping.
