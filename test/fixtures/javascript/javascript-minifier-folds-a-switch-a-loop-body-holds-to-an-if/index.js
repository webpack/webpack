for (;;) switch (x) { case 1: a(); continue; default: b(); }
for (;;) switch (x) { case 1: a(); break; default: b(); }
for (;;) switch (x) { case 1: break; default: b(); }
for (;;) switch (x) { case 1: if (y) break; a(); break; default: b(); }
for (k in o) switch (k) { default: b(); case 1: c(); }
L: for (;;) switch (x) { case 1: a(); continue L; default: b(); }
L: for (;;) { M: for (;;) switch (x) { case 1: a(); continue L; default: b(); } }
for (;;) N: switch (x) { case 1: a(); continue; default: b(); }
do switch (x) { case 1: a(); continue; default: b(); } while (y);
while (y) switch (x) { case 1: a(); }
if (q) for (;;) switch (x) { case 1: a(); break; default: if (y) b(); } else c();
if (q) for (;;) switch (x) { case 1: a(); } else c();
if (q) { for (;;) switch (x) { case 1: a(); break; default: if (y) b(); } } else c();
for (;;) switch (x) { case 1: a(); continue; case 2: c(); continue; }
for (;;) { switch (x) { case 1: a(); continue; default: b(); } c(); }
