A group rule nested in a style rule goes out of it with the parent written inside: `.b{@media print{color:blue}}` is `@media print{.b{color:blue}}`, and what follows it in the block opens a rule of its own.
A `@scope`, an unknown at-rule and `@keyframes` stay where they are, as what they hold is not read against the parent.
