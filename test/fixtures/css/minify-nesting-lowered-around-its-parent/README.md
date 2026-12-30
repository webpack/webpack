A nested rule whose `&` isn't what its selector starts with names the whole parent: `.dark &` in `.a .t` is `.dark :is(.a .t)`, not `.a .dark .t`.
The outer parent stays in front only where `&` starts the selector and the parent it stands for is one compound, as in `&:hover`.
A list of compounds names that parent once, `:is(.r,.s) :is(.u,.v)`, so it grows by a level and never doubles with it.
