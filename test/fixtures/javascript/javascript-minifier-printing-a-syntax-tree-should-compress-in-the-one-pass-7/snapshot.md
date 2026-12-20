## tokenizes: tokens

```
if[0,2] ([3,4] name[4,5] )[5,6] {[7,8] if[9,11] ([12,13] true[13,17] )[17,18] {[19,20] name[21,22] ([22,23] )[23,24] ;[24,25] name[26,27] ([27,28] )[28,29] }[30,31] }[32,33] else[34,38] name[39,40] ([40,41] )[41,42] ;[42,43] if[44,46] ([47,48] name[48,49] )[49,50] {[51,52] if[53,55] ([56,57] false[57,62] )[62,63] {[64,65] name[66,67] ([67,68] )[68,69] }[70,71] else[72,76] {[77,78] name[79,80] ([80,81] )[81,82] ;[82,83] name[84,85] ([85,86] )[86,87] }[88,89] }[90,91] else[92,96] name[97,98] ([98,99] )[99,100] ;[100,101] while[102,107] ([108,109] name[109,110] )[110,111] {[112,113] if[114,116] ([117,118] num[118,119] )[119,120] {[121,122] name[123,124] ([124,125] )[125,126] ;[126,127] name[128,129] ([129,130] )[130,131] }[132,133] }[134,135] end=135
```

## parses: tree

```
Program[0,135] sourceType="module"
  body[0]: IfStatement[0,43]
    test: Identifier[4,5] name="x"
    consequent: BlockStatement[7,33]
      body: IfStatement[9,31]
        test: Literal[13,17] value=true raw="true"
        consequent: BlockStatement[19,31]
          body[0]: ExpressionStatement[21,25]
            expression: CallExpression[21,24]
              callee: Identifier[21,22] name="b"
          body[1]: ExpressionStatement[26,29]
            expression: CallExpression[26,29]
              callee: Identifier[26,27] name="c"
    alternate: ExpressionStatement[39,43]
      expression: CallExpression[39,42]
        callee: Identifier[39,40] name="d"
  body[1]: IfStatement[44,101]
    test: Identifier[48,49] name="x"
    consequent: BlockStatement[51,91]
      body: IfStatement[53,89]
        test: Literal[57,62] value=false raw="false"
        consequent: BlockStatement[64,71]
          body: ExpressionStatement[66,69]
            expression: CallExpression[66,69]
              callee: Identifier[66,67] name="b"
        alternate: BlockStatement[77,89]
          body[0]: ExpressionStatement[79,83]
            expression: CallExpression[79,82]
              callee: Identifier[79,80] name="c"
          body[1]: ExpressionStatement[84,87]
            expression: CallExpression[84,87]
              callee: Identifier[84,85] name="e"
    alternate: ExpressionStatement[97,101]
      expression: CallExpression[97,100]
        callee: Identifier[97,98] name="d"
  body[2]: WhileStatement[102,135]
    test: Identifier[109,110] name="x"
    body: BlockStatement[112,135]
      body: IfStatement[114,133]
        test: Literal[118,119] value=1 raw="1"
        consequent: BlockStatement[121,133]
          body[0]: ExpressionStatement[123,127]
            expression: CallExpression[123,126]
              callee: Identifier[123,124] name="b"
          body[1]: ExpressionStatement[128,131]
            expression: CallExpression[128,131]
              callee: Identifier[128,129] name="c"
```

## prints {"mode":"beautify"}: code

```
if (x) {
  if (true) {
    b();
    c();
  }
} else d();
if (x) {
  if (false) {
    b();
  } else {
    c();
    e();
  }
} else d();
while (x) {
  if (1) {
    b();
    c();
  }
}
```

## prints {"mode":"minify"}: code

```
if(x){if(true){b();c()}}else d();if(x){if(false){b()}else{c();e()}}else d();while(x){if(1){b();c()}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
if(x){b(),c()}else d();if(x){c(),e()}else d();for(;x;){b(),c()}
```

## prints {"mode":"copy"}: code

```
if (x) { if (true) { b(); c() } } else d(); if (x) { if (false) { b() } else { c(); e() } } else d(); while (x) { if (1) { b(); c() } }
```
