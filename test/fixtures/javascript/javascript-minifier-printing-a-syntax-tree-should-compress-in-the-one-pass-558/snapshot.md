## tokenizes: tokens

```
for[0,3] ([3,4] ;[4,5] ;[5,6] )[6,7] {[7,8] if[8,10] ([10,11] name[11,12] )[12,13] break[13,18] ;[18,19] else[19,23] name[24,25] ([25,26] )[26,27] ;[27,28] name[28,29] ([29,30] )[30,31] }[31,32] for[32,35] ([35,36] ;[36,37] ;[37,38] )[38,39] {[39,40] if[40,42] ([42,43] name[43,44] )[44,45] name[45,46] ([46,47] )[47,48] ;[48,49] else[49,53] break[54,59] ;[59,60] name[60,61] ([61,62] )[62,63] }[63,64] while[64,69] ([69,70] num[70,71] )[71,72] {[72,73] if[73,75] ([75,76] name[76,77] )[77,78] break[78,83] ;[83,84] else[84,88] name[89,90] ([90,91] )[91,92] }[92,93] end=93
```

## parses: tree

```
Program[0,93] sourceType="module"
  body[0]: ForStatement[0,32]
    body: BlockStatement[7,32]
      body[0]: IfStatement[8,28]
        test: Identifier[11,12] name="x"
        consequent: BreakStatement[13,19]
        alternate: ExpressionStatement[24,28]
          expression: CallExpression[24,27]
            callee: Identifier[24,25] name="y"
      body[1]: ExpressionStatement[28,31]
        expression: CallExpression[28,31]
          callee: Identifier[28,29] name="z"
  body[1]: ForStatement[32,64]
    body: BlockStatement[39,64]
      body[0]: IfStatement[40,60]
        test: Identifier[43,44] name="x"
        consequent: ExpressionStatement[45,49]
          expression: CallExpression[45,48]
            callee: Identifier[45,46] name="y"
        alternate: BreakStatement[54,60]
      body[1]: ExpressionStatement[60,63]
        expression: CallExpression[60,63]
          callee: Identifier[60,61] name="z"
  body[2]: WhileStatement[64,93]
    test: Literal[70,71] value=1 raw="1"
    body: BlockStatement[72,93]
      body: IfStatement[73,92]
        test: Identifier[76,77] name="x"
        consequent: BreakStatement[78,84]
        alternate: ExpressionStatement[89,92]
          expression: CallExpression[89,92]
            callee: Identifier[89,90] name="y"
```

## prints {"mode":"beautify"}: code

```
for (;;) {
  if (x) break; else y();
  z();
}
for (;;) {
  if (x) y(); else break;
  z();
}
while (1) {
  if (x) break; else y();
}
```

## prints {"mode":"minify"}: code

```
for(;;){if(x)break;else y();z()}for(;;){if(x)y();else break;z()}while(1){if(x)break;else y()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
for(;!x;)y(),z();for(;x;)y(),z();for(;!x;)y();
```

## prints {"mode":"copy"}: code

```
for(;;){if(x)break;else y();z()}for(;;){if(x)y();else break;z()}while(1){if(x)break;else y()}
```
