## tokenizes: tokens

```
if[0,2] ([3,4] name[4,5] )[5,6] name[7,8] ;[8,9] else[10,14] name[15,16] ;[16,17] if[18,20] ([21,22] name[22,23] )[23,24] {[25,26] if[27,29] ([30,31] name[31,32] )[32,33] name[34,35] }[36,37] else[38,42] name[43,44] ;[44,45] if[46,48] ([49,50] name[50,51] )[51,52] for[53,56] ([57,58] ;[58,59] ;[59,60] )[60,61] if[62,64] ([65,66] name[66,67] )[67,68] name[69,70] ;[70,71] else[72,76] name[77,78] ;[78,79] if[80,82] ([83,84] name[84,85] )[85,86] while[87,92] ([93,94] name[94,95] )[95,96] if[97,99] ([100,101] name[101,102] )[102,103] name[104,105] ;[105,106] else[107,111] name[112,113] ;[113,114] else[115,119] name[120,121] ;[121,122] if[123,125] ([126,127] name[127,128] )[128,129] name[130,135] :[135,136] if[137,139] ([140,141] name[141,142] )[142,143] name[144,145] ;[145,146] else[147,151] name[152,153] ;[153,154] if[155,157] ([158,159] name[159,160] )[160,161] do[162,164] name[165,166] ;[166,167] while[168,173] ([174,175] name[175,176] )[176,177] ;[177,178] else[179,183] name[184,185] ;[185,186] if[187,189] ([190,191] name[191,192] )[192,193] name[194,195] ;[195,196] else[197,201] if[202,204] ([205,206] name[206,207] )[207,208] name[209,210] ;[210,211] else[212,216] name[217,218] ;[218,219] if[220,222] ([223,224] name[224,225] )[225,226] if[227,229] ([230,231] name[231,232] )[232,233] name[234,235] ;[235,236] else[237,241] name[242,243] ;[243,244] if[245,247] ([248,249] name[249,250] )[250,251] ;[252,253] else[254,258] ;[259,260] end=260
```

## parses: tree

```
Program[0,260] sourceType="module"
  body[0]: IfStatement[0,17]
    test: Identifier[4,5] name="a"
    consequent: ExpressionStatement[7,9]
      expression: Identifier[7,8] name="b"
    alternate: ExpressionStatement[15,17]
      expression: Identifier[15,16] name="c"
  body[1]: IfStatement[18,45]
    test: Identifier[22,23] name="a"
    consequent: BlockStatement[25,37]
      body: IfStatement[27,35]
        test: Identifier[31,32] name="b"
        consequent: ExpressionStatement[34,35]
          expression: Identifier[34,35] name="c"
    alternate: ExpressionStatement[43,45]
      expression: Identifier[43,44] name="d"
  body[2]: IfStatement[46,79]
    test: Identifier[50,51] name="a"
    consequent: ForStatement[53,79]
      body: IfStatement[62,79]
        test: Identifier[66,67] name="b"
        consequent: ExpressionStatement[69,71]
          expression: Identifier[69,70] name="c"
        alternate: ExpressionStatement[77,79]
          expression: Identifier[77,78] name="d"
  body[3]: IfStatement[80,122]
    test: Identifier[84,85] name="a"
    consequent: WhileStatement[87,114]
      test: Identifier[94,95] name="b"
      body: IfStatement[97,114]
        test: Identifier[101,102] name="c"
        consequent: ExpressionStatement[104,106]
          expression: Identifier[104,105] name="d"
        alternate: ExpressionStatement[112,114]
          expression: Identifier[112,113] name="e"
    alternate: ExpressionStatement[120,122]
      expression: Identifier[120,121] name="f"
  body[4]: IfStatement[123,154]
    test: Identifier[127,128] name="a"
    consequent: LabeledStatement[130,154]
      label: Identifier[130,135] name="label"
      body: IfStatement[137,154]
        test: Identifier[141,142] name="b"
        consequent: ExpressionStatement[144,146]
          expression: Identifier[144,145] name="c"
        alternate: ExpressionStatement[152,154]
          expression: Identifier[152,153] name="d"
  body[5]: IfStatement[155,186]
    test: Identifier[159,160] name="a"
    consequent: DoWhileStatement[162,178]
      body: ExpressionStatement[165,167]
        expression: Identifier[165,166] name="b"
      test: Identifier[175,176] name="c"
    alternate: ExpressionStatement[184,186]
      expression: Identifier[184,185] name="d"
  body[6]: IfStatement[187,219]
    test: Identifier[191,192] name="a"
    consequent: ExpressionStatement[194,196]
      expression: Identifier[194,195] name="b"
    alternate: IfStatement[202,219]
      test: Identifier[206,207] name="c"
      consequent: ExpressionStatement[209,211]
        expression: Identifier[209,210] name="d"
      alternate: ExpressionStatement[217,219]
        expression: Identifier[217,218] name="e"
  body[7]: IfStatement[220,244]
    test: Identifier[224,225] name="a"
    consequent: IfStatement[227,244]
      test: Identifier[231,232] name="b"
      consequent: ExpressionStatement[234,236]
        expression: Identifier[234,235] name="c"
      alternate: ExpressionStatement[242,244]
        expression: Identifier[242,243] name="d"
  body[8]: IfStatement[245,260]
    test: Identifier[249,250] name="a"
    consequent: EmptyStatement[252,253]
    alternate: EmptyStatement[259,260]
```

## prints {"mode":"beautify"}: code

```
if (a) b; else c;
if (a) {
  if (b) c;
} else d;
if (a) for (;;) if (b) c; else d;
if (a) while (b) if (c) d; else e; else f;
if (a) label: if (b) c; else d;
if (a) do {
  b;
} while (c); else d;
if (a) b; else if (c) d; else e;
if (a) if (b) c; else d;
if (a) ; else ;
```

## prints {"mode":"minify"}: code

```
if(a)b;else c;if(a){if(b)c}else d;if(a)for(;;)if(b)c;else d;if(a)while(b)if(c)d;else e;else f;if(a)label:if(b)c;else d;if(a)do{b}while(c);else d;if(a)b;else if(c)d;else e;if(a)if(b)c;else d;if(a);else;
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
a?b:c;if(a){if(b)c}else d;if(a)for(;;)b?c:d;if(a)for(;b;)c?d:e;else f;if(a)b?c:d;if(a)do{b}while(c);else d;a?b:c?d:e;if(a)b?c:d;a;
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
a?b:c;if(a){if(b)c}else d;if(a)for(;;)b?c:d;if(a)for(;b;)c?d:e;else f;if(a)b?c:d;if(a)do{b}while(c);else d;a?b:c?d:e;if(a)b?c:d;a;
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
a?b:c;if(a){if(b)c}else d;if(a)for(;;)b?c:d;if(a)for(;b;)c?d:e;else f;if(a)b?c:d;if(a)do{b}while(c);else d;a?b:c?d:e;if(a)b?c:d;a;
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
a?b:c
if(a){if(b)c}else d
if(a)for(;;)b?c:d
if(a)for(;b;)c?d:e
else f
if(a)b?c:d
if(a){do{b}while(c)}else d
a?b:c?d:e
if(a)b?c:d
a

```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
a?b:c;if(a){if(b)c}else d;if(a)for(;;)b?c:d;if(a)for(;b;)c?d:e;else f;if(a)b?c:d;if(a)do{b}while(c);else d;a?b:c?d:e;if(a)b?c:d;a;
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
a?b:c;if(a){if(b)c}else d;if(a)for(;;)b?c:d;if(a)for(;b;)c?d:e;else f;if(a)b?c:d;if(a)do{b}while(c);else d;a?b:c?d:e;if(a)b?c:d;a;
```

## prints {"mode":"copy"}: code

```
if (a) b; else c; if (a) { if (b) c } else d; if (a) for (;;) if (b) c; else d; if (a) while (b) if (c) d; else e; else f; if (a) label: if (b) c; else d; if (a) do b; while (c); else d; if (a) b; else if (c) d; else e; if (a) if (b) c; else d; if (a) ; else ;
```
