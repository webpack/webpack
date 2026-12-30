A nested rule whose `&` isn't what its selector starts with names the whole parent: `.dark &` in `.a .t` is `.dark :is(.a .t)`, not `.a .dark .t`.
The outer parent stays in front only where `&` starts the selector and the parent it stands for is one compound, as in `&:hover`.
