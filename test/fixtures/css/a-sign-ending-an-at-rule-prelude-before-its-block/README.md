A `+` or `-` ending an at-rule's prelude reads no space before the block's
first item: the space a beautified print writes before `{` ends the prelude,
so `@import+{{` and `@import+ {{` say the same.
