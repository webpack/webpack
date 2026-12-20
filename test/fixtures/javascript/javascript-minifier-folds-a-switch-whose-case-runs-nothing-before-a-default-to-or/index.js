switch (x) { case 1: break; default: b(); }
switch (x) { case "a": break; bar(); default: b(); }
switch (x) { case 1: break; default: y = b(); }
switch (x) { case 1: break; default: b(), c(); }
switch ({}.a) { case 1: break; default: b(); }
switch (x) { case 1: let y = a(); break; default: y = b(); }
