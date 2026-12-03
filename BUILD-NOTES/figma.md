# Build Notes: Figma (scripted builds)

Traps met when building designs in Figma by script. A build aid only: what
is easy to script never decides the design (protocol step 3).

**Status: reported 2026-12-03, not reproduced.** Every row comes from an
agent's account of five builds. Some may be script or connector quirks, or
version-specific. Before relying on a row, run the smallest script that
should trigger it. When one reproduces, change its status to
`reproduced YYYY-MM-DD`; when it doesn't, remove it.

| Reported behavior | Suggested workaround | Status |
|---|---|---|
| Binding a color variable resets paint opacity | Reassign opacity after binding | reported |
| `clone()` resets bound-paint opacity | Reassign opacity on the clone (inferred from the row above) | reported |
| A bound paint can render its black placeholder | Write the resolved value into the paint's `color` as well | reported |
| SF Pro is listed as available but missing | Check `hasMissingFont` before building on it | reported |
| An empty auto-layout spacer comes out 100px tall | Set its size explicitly (inferred) | reported |
| `resize()` locks sizing to FIXED | Set hug/fill after resizing | reported |
| Text set to FILL inside a horizontal row can collapse to width 0 | Check its width after layout; give the row or text a set width (inferred) | reported |

"Inferred" workarounds are ours; the report gave none.
