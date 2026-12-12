## tokenizes: tokens

```
while[0,5] ([5,6] name[6,7] &&[7,9] name[9,10] )[10,11] {[11,12] if[12,14] ([14,15] delete[15,21] name[22,23] .[23,24] name[24,25] )[25,26] {[26,27] }[27,28] else[28,32] {[32,33] break[33,38] }[38,39] name[39,40] ([40,41] )[41,42] }[42,43] while[43,48] ([48,49] name[49,50] )[50,51] {[51,52] if[52,54] ([54,55] name[55,56] )[56,57] ;[57,58] else[58,62] break[63,68] ;[68,69] name[69,70] ([70,71] )[71,72] }[72,73] for[73,76] ([76,77] ;[77,78] ;[78,79] )[79,80] {[80,81] if[81,83] ([83,84] name[84,85] )[85,86] {[86,87] comment[87,95|89,93|87,89]/* }[95,96] else[96,100] break[101,106] ;[106,107] name[107,108] ([108,109] )[109,110] }[110,111] while[111,116] ([116,117] name[117,118] )[118,119] {[119,120] if[120,122] ([122,123] name[123,124] )[124,125] {[125,126] var[126,129] name[130,131] }[131,132] else[132,136] break[137,142] ;[142,143] name[143,144] ([144,145] )[145,146] }[146,147] for[147,150] ([150,151] ;[151,152] ;[152,153] )[153,154] {[154,155] if[155,157] ([157,158] name[158,159] )[159,160] {[160,161] }[161,162] else[162,166] break[167,172] }[172,173] end=173
```

## parses: tree

```
Program[0,173] sourceType="module"
  body[0]: WhileStatement[0,43]
    test: LogicalExpression[6,10] operator="&&"
      left: Identifier[6,7] name="a"
      right: Identifier[9,10] name="b"
    body: BlockStatement[11,43]
      body[0]: IfStatement[12,39]
        test: UnaryExpression[15,25] prefix operator="delete"
          argument: MemberExpression[22,25]
            object: Identifier[22,23] name="x"
            property: Identifier[24,25] name="a"
        consequent: BlockStatement[26,28]
        alternate: BlockStatement[32,39]
          body: BreakStatement[33,38]
      body[1]: ExpressionStatement[39,42]
        expression: CallExpression[39,42]
          callee: Identifier[39,40] name="f"
  body[1]: WhileStatement[43,73]
    test: Identifier[49,50] name="a"
    body: BlockStatement[51,73]
      body[0]: IfStatement[52,69]
        test: Identifier[55,56] name="c"
        consequent: EmptyStatement[57,58]
        alternate: BreakStatement[63,69]
      body[1]: ExpressionStatement[69,72]
        expression: CallExpression[69,72]
          callee: Identifier[69,70] name="f"
  body[2]: ForStatement[73,111]
    body: BlockStatement[80,111]
      body[0]: IfStatement[81,107]
        test: Identifier[84,85] name="c"
        consequent: BlockStatement[86,96]
        alternate: BreakStatement[101,107]
      body[1]: ExpressionStatement[107,110]
        expression: CallExpression[107,110]
          callee: Identifier[107,108] name="f"
  body[3]: WhileStatement[111,147]
    test: Identifier[117,118] name="a"
    body: BlockStatement[119,147]
      body[0]: IfStatement[120,143]
        test: Identifier[123,124] name="c"
        consequent: BlockStatement[125,132]
          body: VariableDeclaration[126,131] kind="var"
            declarations: VariableDeclarator[130,131]
              id: Identifier[130,131] name="q"
        alternate: BreakStatement[137,143]
      body[1]: ExpressionStatement[143,146]
        expression: CallExpression[143,146]
          callee: Identifier[143,144] name="f"
  body[4]: ForStatement[147,173]
    body: BlockStatement[154,173]
      body: IfStatement[155,172]
        test: Identifier[158,159] name="x"
        consequent: BlockStatement[160,162]
        alternate: BreakStatement[167,172]
```

## prints {"mode":"beautify"}: code

```
while (a && b) {
  if (delete x.a) {} else {
    break;
  }
  f();
}
while (a) {
  if (c) ; else break;
  f();
}
for (;;) {
  if (c) {} else break;
  f();
}
while (a) {
  if (c) {
    var q;
  } else break;
  f();
}
for (;;) {
  if (x) {} else break;
}
```

## prints {"mode":"minify"}: code

```
while(a&&b){if(delete x.a){}else{break}f()}while(a){if(c);else break;f()}for(;;){if(c){}else break;f()}while(a){if(c){var q}else break;f()}for(;;){if(x){}else break}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false}: code

```
while(a&&b&&delete x.a)f();while(a&&c)f();for(;;){if(c){/*! k */}else break;f()}while(a&&c){var q;f()}for(;x;);
```

## prints {"mode":"copy"}: code

```
while(a&&b){if(delete x.a){}else{break}f()}while(a){if(c);else break;f()}for(;;){if(c){/*! k */}else break;f()}while(a){if(c){var q}else break;f()}for(;;){if(x){}else break}
```
