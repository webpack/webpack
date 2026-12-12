## tokenizes: tokens

```
if[0,2] ([3,4] name[4,5] )[5,6] {[7,8] if[9,11] ([12,13] name[13,14] )[14,15] name[16,17] ([17,18] )[18,19] ;[19,20] }[21,22] else[23,27] name[28,29] ([29,30] )[30,31] ;[31,32] if[33,35] ([36,37] name[37,38] )[38,39] {[40,41] for[42,45] ([46,47] ;[47,48] ;[48,49] )[49,50] if[51,53] ([54,55] name[55,56] )[56,57] name[58,59] ([59,60] )[60,61] ;[61,62] }[63,64] else[65,69] name[70,71] ([71,72] )[72,73] ;[73,74] if[75,77] ([78,79] name[79,80] )[80,81] {[82,83] if[84,86] ([87,88] name[88,89] )[89,90] name[91,92] ([92,93] )[93,94] ;[94,95] else[96,100] name[101,102] ([102,103] )[103,104] ;[104,105] }[106,107] else[108,112] name[113,114] ([114,115] )[115,116] ;[116,117] if[118,120] ([121,122] name[122,123] )[123,124] {[125,126] name[127,128] :[128,129] if[130,132] ([133,134] name[134,135] )[135,136] for[137,140] ([141,142] ;[142,143] ;[143,144] )[144,145] break[146,151] name[152,153] ;[153,154] }[155,156] else[157,161] name[162,163] ([163,164] )[164,165] ;[165,166] end=166
```

## parses: tree

```
Program[0,166] sourceType="module"
  body[0]: IfStatement[0,32]
    test: Identifier[4,5] name="a"
    consequent: BlockStatement[7,22]
      body: IfStatement[9,20]
        test: Identifier[13,14] name="b"
        consequent: ExpressionStatement[16,20]
          expression: CallExpression[16,19]
            callee: Identifier[16,17] name="c"
    alternate: ExpressionStatement[28,32]
      expression: CallExpression[28,31]
        callee: Identifier[28,29] name="d"
  body[1]: IfStatement[33,74]
    test: Identifier[37,38] name="a"
    consequent: BlockStatement[40,64]
      body: ForStatement[42,62]
        body: IfStatement[51,62]
          test: Identifier[55,56] name="b"
          consequent: ExpressionStatement[58,62]
            expression: CallExpression[58,61]
              callee: Identifier[58,59] name="c"
    alternate: ExpressionStatement[70,74]
      expression: CallExpression[70,73]
        callee: Identifier[70,71] name="d"
  body[2]: IfStatement[75,117]
    test: Identifier[79,80] name="a"
    consequent: BlockStatement[82,107]
      body: IfStatement[84,105]
        test: Identifier[88,89] name="b"
        consequent: ExpressionStatement[91,95]
          expression: CallExpression[91,94]
            callee: Identifier[91,92] name="c"
        alternate: ExpressionStatement[101,105]
          expression: CallExpression[101,104]
            callee: Identifier[101,102] name="e"
    alternate: ExpressionStatement[113,117]
      expression: CallExpression[113,116]
        callee: Identifier[113,114] name="d"
  body[3]: IfStatement[118,166]
    test: Identifier[122,123] name="a"
    consequent: BlockStatement[125,156]
      body: LabeledStatement[127,154]
        label: Identifier[127,128] name="l"
        body: IfStatement[130,154]
          test: Identifier[134,135] name="b"
          consequent: ForStatement[137,154]
            body: BreakStatement[146,154]
              label: Identifier[152,153] name="l"
    alternate: ExpressionStatement[162,166]
      expression: CallExpression[162,165]
        callee: Identifier[162,163] name="d"
```

## prints {"mode":"beautify"}: code

```
if (a) {
  if (b) c();
} else d();
if (a) {
  for (;;) if (b) c();
} else d();
if (a) {
  if (b) c(); else e();
} else d();
if (a) {
  l: if (b) for (;;) break l;
} else d();
```

## prints {"mode":"minify"}: code

```
if(a){if(b)c()}else d();if(a){for(;;)if(b)c()}else d();if(a){if(b)c();else e()}else d();if(a){l:if(b)for(;;)break l}else d();
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
if(a){if(b)c()}else d();if(a){for(;;)if(b)c()}else d();a?b?c():e():d();if(a){e:if(b)for(;;)break e}else d();
```

## prints {"mode":"copy"}: code

```
if (a) { if (b) c(); } else d(); if (a) { for (;;) if (b) c(); } else d(); if (a) { if (b) c(); else e(); } else d(); if (a) { l: if (b) for (;;) break l; } else d();
```
