An adoption agency clone is not the element its range matches

`</b>` runs the adoption agency with `<p>` as the furthest block, so the inner

`<b>` is cloned into `<p>`. Like a rebuilt element, the clone has no start tag

and starts at 0, so it spans `[0,13)` as the outer `<b>` does: reading the slice

back has to find the outer `<b>`, not the clone.
