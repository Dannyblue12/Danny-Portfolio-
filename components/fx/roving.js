/**
 * Arrow-key handling for tab and radio groups (WAI-ARIA pattern): arrows
 * move selection and focus together, Home and End jump to the ends.
 */
export function rovingKeyDown(e, index, count, select) {
  let next = null;
  if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (index + 1) % count;
  else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (index - 1 + count) % count;
  else if (e.key === "Home") next = 0;
  else if (e.key === "End") next = count - 1;
  if (next == null) return;

  e.preventDefault();
  select(next);
  const group = e.currentTarget.closest('[role="tablist"], [role="radiogroup"]');
  group?.querySelectorAll('[role="tab"], [role="radio"]')[next]?.focus();
}
