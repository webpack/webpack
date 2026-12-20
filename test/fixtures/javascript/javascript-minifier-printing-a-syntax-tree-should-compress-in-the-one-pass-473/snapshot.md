## tokenizes: tokens

```
for[0,3] ([3,4] ;[4,5] ;[5,6] )[6,7] {[7,8] if[8,10] ([10,11] name[11,12] )[12,13] {[13,14] name[14,15] ([15,16] )[16,17] ;[17,18] continue[18,26] }[26,27] name[27,28] ([28,29] )[29,30] }[30,31] do[31,33] {[33,34] if[34,36] ([36,37] name[37,38] )[38,39] {[39,40] name[40,41] ([41,42] )[42,43] ;[43,44] continue[44,52] }[52,53] name[53,54] ([54,55] )[55,56] }[56,57] while[57,62] ([62,63] name[63,64] )[64,65] ;[65,66] for[66,69] ([69,70] ;[70,71] ;[71,72] )[72,73] {[73,74] if[74,76] ([76,77] name[77,78] )[78,79] continue[79,87] ;[87,88] name[88,89] ([89,90] )[90,91] }[91,92] while[92,97] ([97,98] name[98,99] )[99,100] {[100,101] if[101,103] ([103,104] name[104,105] )[105,106] continue[106,114] ;[114,115] name[115,116] ([116,117] )[117,118] }[118,119] end=119
```

## parses: tree

```
Program[0,119] sourceType="module"
  body[0]: ForStatement[0,31]
    body: BlockStatement[7,31]
      body[0]: IfStatement[8,27]
        test: Identifier[11,12] name="b"
        consequent: BlockStatement[13,27]
          body[0]: ExpressionStatement[14,18]
            expression: CallExpression[14,17]
              callee: Identifier[14,15] name="x"
          body[1]: ContinueStatement[18,26]
      body[1]: ExpressionStatement[27,30]
        expression: CallExpression[27,30]
          callee: Identifier[27,28] name="y"
  body[1]: DoWhileStatement[31,66]
    body: BlockStatement[33,57]
      body[0]: IfStatement[34,53]
        test: Identifier[37,38] name="b"
        consequent: BlockStatement[39,53]
          body[0]: ExpressionStatement[40,44]
            expression: CallExpression[40,43]
              callee: Identifier[40,41] name="x"
          body[1]: ContinueStatement[44,52]
      body[1]: ExpressionStatement[53,56]
        expression: CallExpression[53,56]
          callee: Identifier[53,54] name="y"
    test: Identifier[63,64] name="t"
  body[2]: ForStatement[66,92]
    body: BlockStatement[73,92]
      body[0]: IfStatement[74,88]
        test: Identifier[77,78] name="b"
        consequent: ContinueStatement[79,88]
      body[1]: ExpressionStatement[88,91]
        expression: CallExpression[88,91]
          callee: Identifier[88,89] name="y"
  body[3]: WhileStatement[92,119]
    test: Identifier[98,99] name="c"
    body: BlockStatement[100,119]
      body[0]: IfStatement[101,115]
        test: Identifier[104,105] name="b"
        consequent: ContinueStatement[106,115]
      body[1]: ExpressionStatement[115,118]
        expression: CallExpression[115,118]
          callee: Identifier[115,116] name="y"
```

## prints {"mode":"beautify"}: code

```
for (;;) {
  if (b) {
    x();
    continue;
  }
  y();
}
do {
  if (b) {
    x();
    continue;
  }
  y();
} while (t);
for (;;) {
  if (b) continue;
  y();
}
while (c) {
  if (b) continue;
  y();
}
```

## prints {"mode":"minify"}: code

```
for(;;){if(b){x();continue}y()}do{if(b){x();continue}y()}while(t);for(;;){if(b)continue;y()}while(c){if(b)continue;y()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
for(;;)b?x():y();do{b?x():y()}while(t);for(;;)b||y();for(;c;)b||y();
```

## prints {"mode":"copy"}: code

```
for(;;){if(b){x();continue}y()}do{if(b){x();continue}y()}while(t);for(;;){if(b)continue;y()}while(c){if(b)continue;y()}
```
