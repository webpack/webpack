Numeric tokens and `-.5` dimensions following a `<digit>-` pair must stay
distinct from the preceding number (`0-1 .5`, `0-.5px` -> `0` and `-.5px`), while
digits ending an identifier (`.p0-1`, `p0/*c*/-1`) stay part of that identifier
or separated from the following number.
