## tokenizes: tokens

```
for[0,3] ([3,4] ;[4,5] ;[5,6] )[6,7] {[7,8] if[8,10] ([10,11] name[11,12] )[12,13] {[13,14] name[14,15] ([15,16] )[16,17] ;[17,18] continue[18,26] }[26,27] name[27,28] ([28,29] )[29,30] }[30,31] function[31,39] name[40,41] ([41,42] name[42,43] )[43,44] {[44,45] if[45,47] ([47,48] name[48,49] )[49,50] {[50,51] name[51,52] ([52,53] )[53,54] ;[54,55] return[55,61] }[61,62] comment[62,67|64,65|62,64]/* name[67,68] ([68,69] )[69,70] }[70,71] function[71,79] name[80,81] ([81,82] name[82,83] )[83,84] {[84,85] if[85,87] ([87,88] name[88,89] )[89,90] {[90,91] name[91,92] ([92,93] )[93,94] ;[94,95] return[95,101] }[101,102] if[102,104] ([104,105] name[105,106] )[106,107] {[107,108] name[108,109] ([109,110] )[110,111] ;[111,112] return[112,118] }[118,119] }[119,120] end=120
```

## parses: tree

```
Program[0,120] sourceType="module"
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
  body[1]: FunctionDeclaration[31,71]
    id: Identifier[40,41] name="f"
    params: Identifier[42,43] name="a"
    body: BlockStatement[44,71]
      body[0]: IfStatement[45,62]
        test: Identifier[48,49] name="a"
        consequent: BlockStatement[50,62]
          body[0]: ExpressionStatement[51,55]
            expression: CallExpression[51,54]
              callee: Identifier[51,52] name="x"
          body[1]: ReturnStatement[55,61]
      body[1]: ExpressionStatement[67,70]
        expression: CallExpression[67,70]
          callee: Identifier[67,68] name="y"
  body[2]: FunctionDeclaration[71,120]
    id: Identifier[80,81] name="g"
    params: Identifier[82,83] name="a"
    body: BlockStatement[84,120]
      body[0]: IfStatement[85,102]
        test: Identifier[88,89] name="a"
        consequent: BlockStatement[90,102]
          body[0]: ExpressionStatement[91,95]
            expression: CallExpression[91,94]
              callee: Identifier[91,92] name="x"
          body[1]: ReturnStatement[95,101]
      body[1]: IfStatement[102,119]
        test: Identifier[105,106] name="a"
        consequent: BlockStatement[107,119]
          body[0]: ExpressionStatement[108,112]
            expression: CallExpression[108,111]
              callee: Identifier[108,109] name="x"
          body[1]: ReturnStatement[112,118]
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
function f(a) {
  if (a) {
    x();
    return;
  }
  y();
}
function g(a) {
  if (a) {
    x();
    return;
  }
  if (a) {
    x();
    return;
  }
}
```

## prints {"mode":"minify"}: code

```
for(;;){if(b){x();continue}y()}function f(a){if(a){x();return}y()}function g(a){if(a){x();return}if(a){x();return}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false},"format":{"comments":"all"}}: code

```
for(;;)b?x():y();function f(n){if(n){x();return}/*c*/y()}function g(n){if(n)x();else if(n)x()}
```

## prints {"mode":"copy"}: code

```
for(;;){if(b){x();continue}y()}function f(a){if(a){x();return}/*c*/y()}function g(a){if(a){x();return}if(a){x();return}}
```
