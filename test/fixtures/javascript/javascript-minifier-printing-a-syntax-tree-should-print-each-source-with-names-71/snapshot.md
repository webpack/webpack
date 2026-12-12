## tokenizes: tokens

```
for[0,3] ([4,5] ;[5,6] ;[6,7] )[7,8] ;[9,10] while[11,16] ([17,18] name[18,19] )[19,20] ;[21,22] for[23,26] ([27,28] name[28,29] in[30,32] name[33,34] )[34,35] ;[36,37] for[38,41] ([42,43] name[43,44] name[45,47] name[48,49] )[49,50] ;[51,52] name[53,54] :[54,55] ;[56,57] name[58,59] :[59,60] {[61,62] break[63,68] name[69,70] }[71,72] name[73,74] :[74,75] for[76,79] ([80,81] ;[81,82] ;[82,83] )[83,84] continue[85,93] name[94,95] ;[95,96] switch[97,103] ([104,105] name[105,106] )[106,107] {[108,109] }[109,110] switch[111,117] ([118,119] name[119,120] )[120,121] {[122,123] case[124,128] num[129,130] :[130,131] case[132,136] num[137,138] :[138,139] name[140,141] ([141,142] )[142,143] ;[143,144] break[145,150] ;[150,151] default[152,159] :[159,160] }[161,162] end=162
```

## parses: tree

```
Program[0,162] sourceType="module"
  body[0]: ForStatement[0,10]
    body: EmptyStatement[9,10]
  body[1]: WhileStatement[11,22]
    test: Identifier[18,19] name="a"
    body: EmptyStatement[21,22]
  body[2]: ForInStatement[23,37]
    left: Identifier[28,29] name="x"
    right: Identifier[33,34] name="y"
    body: EmptyStatement[36,37]
  body[3]: ForOfStatement[38,52]
    left: Identifier[43,44] name="x"
    right: Identifier[48,49] name="y"
    body: EmptyStatement[51,52]
  body[4]: LabeledStatement[53,57]
    label: Identifier[53,54] name="a"
    body: EmptyStatement[56,57]
  body[5]: LabeledStatement[58,72]
    label: Identifier[58,59] name="b"
    body: BlockStatement[61,72]
      body: BreakStatement[63,70]
        label: Identifier[69,70] name="b"
  body[6]: LabeledStatement[73,96]
    label: Identifier[73,74] name="c"
    body: ForStatement[76,96]
      body: ContinueStatement[85,96]
        label: Identifier[94,95] name="c"
  body[7]: SwitchStatement[97,110]
    discriminant: Identifier[105,106] name="a"
  body[8]: SwitchStatement[111,162]
    discriminant: Identifier[119,120] name="a"
    cases[0]: SwitchCase[124,131]
      test: Literal[129,130] value=1 raw="1"
    cases[1]: SwitchCase[132,151]
      test: Literal[137,138] value=2 raw="2"
      consequent[0]: ExpressionStatement[140,144]
        expression: CallExpression[140,143]
          callee: Identifier[140,141] name="b"
      consequent[1]: BreakStatement[145,151]
    cases[2]: SwitchCase[152,160]
```

## prints {"mode":"beautify"}: code

```
for (;;) ;
while (a) ;
for (x in y) ;
for (x of y) ;
a: ;
b: {
  break b;
}
c: for (;;) continue c;
switch (a) {}
switch (a) {
  case 1:
  case 2:
  b();
  break;
  default:
}
```

## prints {"mode":"minify"}: code

```
for(;;);while(a);for(x in y);for(x of y);a:;b:{break b}c:for(;;)continue c;switch(a){}switch(a){case 1:case 2:b();break;default:}
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
for(;;);while(a);for(x in y);for(x of y);for(;;)continue;a;switch(a){case 1:case 2:b()}
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
for(;;);while(a);for(x in y);for(x of y);for(;;)continue;a;switch(a){case 1:case 2:b()}
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
for(;;);while(a);for(x in y);for(x of y);for(;;)continue;a;switch(a){case 1:case 2:b()}
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
for(;;);while(a);for(x in y);for(x of y);for(;;)continue
a
switch(a){case 1:case 2:b()}
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
for(;;);while(a);for(x in y);for(x of y);for(;;)continue;a;switch(a){case 1:case 2:b()}
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
for(;;);while(a);for(x in y);for(x of y);for(;;)continue;a;switch(a){case 1:case 2:b()}
```

## prints {"mode":"copy"}: code

```
for (;;) ; while (a) ; for (x in y) ; for (x of y) ; a: ; b: { break b } c: for (;;) continue c; switch (a) {} switch (a) { case 1: case 2: b(); break; default: }
```
