## tokenizes: tokens

```
for[0,3] ([3,4] ;[4,5] ;[5,6] )[6,7] {[7,8] if[8,10] ([10,11] name[11,12] )[12,13] break[13,18] ;[18,19] else[19,23] ([23,24] {[24,25] }[25,26] )[26,27] .[27,28] name[28,29] =[29,30] num[30,31] ;[31,32] name[32,33] ([33,34] )[34,35] }[35,36] for[36,39] ([39,40] ;[40,41] ;[41,42] )[42,43] {[43,44] if[44,46] ([46,47] name[47,48] )[48,49] break[49,54] ;[54,55] else[55,59] {[59,60] name[60,61] ([61,62] )[62,63] ;[63,64] name[64,65] ([65,66] )[66,67] }[67,68] name[68,69] ([69,70] )[70,71] }[71,72] for[72,75] ([75,76] ;[76,77] ;[77,78] )[78,79] {[79,80] if[80,82] ([82,83] name[83,84] )[84,85] break[85,90] ;[90,91] else[91,95] comment[95,100|97,98|95,97]/* name[100,101] ([101,102] )[102,103] ;[103,104] name[104,105] ([105,106] )[106,107] }[107,108] end=108
```

## parses: tree

```
Program[0,108] sourceType="module"
  body[0]: ForStatement[0,36]
    body: BlockStatement[7,36]
      body[0]: IfStatement[8,32]
        test: Identifier[11,12] name="x"
        consequent: BreakStatement[13,19]
        alternate: ExpressionStatement[23,32]
          expression: AssignmentExpression[23,31] operator="="
            left: MemberExpression[23,29]
              object: ObjectExpression[24,26]
              property: Identifier[28,29] name="a"
            right: Literal[30,31] value=1 raw="1"
      body[1]: ExpressionStatement[32,35]
        expression: CallExpression[32,35]
          callee: Identifier[32,33] name="z"
  body[1]: ForStatement[36,72]
    body: BlockStatement[43,72]
      body[0]: IfStatement[44,68]
        test: Identifier[47,48] name="x"
        consequent: BreakStatement[49,55]
        alternate: BlockStatement[59,68]
          body[0]: ExpressionStatement[60,64]
            expression: CallExpression[60,63]
              callee: Identifier[60,61] name="y"
          body[1]: ExpressionStatement[64,67]
            expression: CallExpression[64,67]
              callee: Identifier[64,65] name="q"
      body[1]: ExpressionStatement[68,71]
        expression: CallExpression[68,71]
          callee: Identifier[68,69] name="z"
  body[2]: ForStatement[72,108]
    body: BlockStatement[79,108]
      body[0]: IfStatement[80,104]
        test: Identifier[83,84] name="x"
        consequent: BreakStatement[85,91]
        alternate: ExpressionStatement[100,104]
          expression: CallExpression[100,103]
            callee: Identifier[100,101] name="y"
      body[1]: ExpressionStatement[104,107]
        expression: CallExpression[104,107]
          callee: Identifier[104,105] name="z"
```

## prints {"mode":"beautify"}: code

```
for (;;) {
  if (x) break; else ({}).a = 1;
  z();
}
for (;;) {
  if (x) break; else {
    y();
    q();
  }
  z();
}
for (;;) {
  if (x) break; else y();
  z();
}
```

## prints {"mode":"minify"}: code

```
for(;;){if(x)break;else({}).a=1;z()}for(;;){if(x)break;else{y();q()}z()}for(;;){if(x)break;else y();z()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false},"format":{"comments":"all"}}: code

```
for(;!x;)z();for(;!x;)y(),q(),z();for(;;){if(x)break;else/*k*/y();z()}
```

## prints {"mode":"copy"}: code

```
for(;;){if(x)break;else({}).a=1;z()}for(;;){if(x)break;else{y();q()}z()}for(;;){if(x)break;else/*k*/y();z()}
```
