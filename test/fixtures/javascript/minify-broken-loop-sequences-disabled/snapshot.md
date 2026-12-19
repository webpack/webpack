## tokenizes: tokens

```
for[0,3] ([4,5] ;[5,6] ;[6,7] )[7,8] break[9,14] ;[14,15] for[16,19] ([20,21] name[21,22] ([22,23] )[23,24] ;[24,25] ;[25,26] )[26,27] break[28,33] ;[33,34] for[35,38] ([39,40] ;[40,41] name[42,43] ([43,44] )[44,45] ;[45,46] )[46,47] break[48,53] ;[53,54] for[55,58] ([59,60] name[60,61] ([61,62] )[62,63] ;[63,64] name[65,66] ([66,67] )[67,68] ;[68,69] )[69,70] break[71,76] ;[76,77] for[78,81] ([82,83] ;[83,84] ;[84,85] name[86,87] ([87,88] )[88,89] )[89,90] break[91,96] ;[96,97] for[98,101] ([102,103] name[103,104] ([104,105] )[105,106] ;[106,107] ;[107,108] name[109,110] ([110,111] )[111,112] )[112,113] break[114,119] ;[119,120] for[121,124] ([125,126] ;[126,127] name[128,129] ([129,130] )[130,131] ;[131,132] name[133,134] ([134,135] )[135,136] )[136,137] break[138,143] ;[143,144] for[145,148] ([149,150] name[150,151] ([151,152] )[152,153] ;[153,154] name[155,156] ([156,157] )[157,158] ;[158,159] name[160,161] ([161,162] )[162,163] )[163,164] break[165,170] ;[170,171] end=172
```

## parses: tree

```
Program[0,172] sourceType="module"
  body[0]: ForStatement[0,15]
    body: BreakStatement[9,15]
  body[1]: ForStatement[16,34]
    init: CallExpression[21,24]
      callee: Identifier[21,22] name="a"
    body: BreakStatement[28,34]
  body[2]: ForStatement[35,54]
    test: CallExpression[42,45]
      callee: Identifier[42,43] name="b"
    body: BreakStatement[48,54]
  body[3]: ForStatement[55,77]
    init: CallExpression[60,63]
      callee: Identifier[60,61] name="c"
    test: CallExpression[65,68]
      callee: Identifier[65,66] name="d"
    body: BreakStatement[71,77]
  body[4]: ForStatement[78,97]
    update: CallExpression[86,89]
      callee: Identifier[86,87] name="e"
    body: BreakStatement[91,97]
  body[5]: ForStatement[98,120]
    init: CallExpression[103,106]
      callee: Identifier[103,104] name="f"
    update: CallExpression[109,112]
      callee: Identifier[109,110] name="g"
    body: BreakStatement[114,120]
  body[6]: ForStatement[121,144]
    test: CallExpression[128,131]
      callee: Identifier[128,129] name="h"
    update: CallExpression[133,136]
      callee: Identifier[133,134] name="i"
    body: BreakStatement[138,144]
  body[7]: ForStatement[145,171]
    init: CallExpression[150,153]
      callee: Identifier[150,151] name="j"
    test: CallExpression[155,158]
      callee: Identifier[155,156] name="k"
    update: CallExpression[160,163]
      callee: Identifier[160,161] name="l"
    body: BreakStatement[165,171]
```

## prints {"mode":"beautify"}: code

```
for (;;) break;
for (a(); ;) break;
for (;b();) break;
for (c(); d();) break;
for (;;e()) break;
for (f(); ;g()) break;
for (;h(); i()) break;
for (j(); k(); l()) break;
```

## prints {"mode":"minify"}: code

```
for(;;)break;for(a();;)break;for(;b();)break;for(c();d();)break;for(;;e())break;for(f();;g())break;for(;h();i())break;for(j();k();l())break;
```

## prints {"mode":"minify","compress":{"defaults":false,"loops":true,"dead_code":true},"mangle":false}: code

```
a();b();c();d();f();h();j();k();
```

## prints {"mode":"copy"}: code

```
for (;;) break;
for (a();;) break;
for (; b();) break;
for (c(); d();) break;
for (;; e()) break;
for (f();; g()) break;
for (; h(); i()) break;
for (j(); k(); l()) break;

```
