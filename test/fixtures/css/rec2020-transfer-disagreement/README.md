CSS Color 4 defines Rec. 2020 using BT.1886's gamma of 2.4. WebKit 27.2 follows
that curve while Blink and Gecko still use the older BT.2020 transfer. Preserve
direct, relative and mixed colors across both implementations, including when
approximate conversion is enabled. Legacy fallbacks use the current curve.

Reference: https://drafts.csswg.org/css-color-4/#predefined-rec2020
