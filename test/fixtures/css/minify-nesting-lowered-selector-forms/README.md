What a nested selector writes for its parent: the parent as it is where the match and the specificity stay, else `:is()`, or `:not(:not())` around a pseudo a target may not know.
A selector a browser drops (`&|b`, `&#1`, a leading comma) takes its whole rule with it.
A parent that is a pseudo-element stays in `:is()`, as `&` never stands for one.
