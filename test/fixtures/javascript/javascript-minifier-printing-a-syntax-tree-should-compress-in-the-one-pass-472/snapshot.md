## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] if[14,16] ([16,17] name[17,18] )[18,19] {[19,20] name[20,21] ([21,22] )[22,23] ;[23,24] name[24,25] ([25,26] )[26,27] ;[27,28] return[28,34] }[34,35] name[35,36] ([36,37] )[37,38] }[38,39] function[39,47] name[48,49] ([49,50] name[50,51] )[51,52] {[52,53] if[53,55] ([55,56] name[56,57] )[57,58] {[58,59] name[59,60] ([60,61] )[61,62] ;[62,63] return[63,69] void[70,74] num[75,76] }[76,77] return[77,83] name[84,85] ([85,86] )[86,87] }[87,88] function[88,96] name[97,98] ([98,99] name[99,100] )[100,101] {[101,102] if[102,104] ([104,105] name[105,106] )[106,107] {[107,108] name[108,109] ([109,110] )[110,111] ;[111,112] return[112,118] }[118,119] if[119,121] ([121,122] name[122,123] )[123,124] name[124,125] ([125,126] )[126,127] }[127,128] end=128
```

## parses: tree

```
Program[0,128] sourceType="module"
  body[0]: FunctionDeclaration[0,39]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,39]
      body[0]: IfStatement[14,35]
        test: Identifier[17,18] name="a"
        consequent: BlockStatement[19,35]
          body[0]: ExpressionStatement[20,24]
            expression: CallExpression[20,23]
              callee: Identifier[20,21] name="x"
          body[1]: ExpressionStatement[24,28]
            expression: CallExpression[24,27]
              callee: Identifier[24,25] name="z"
          body[2]: ReturnStatement[28,34]
      body[1]: ExpressionStatement[35,38]
        expression: CallExpression[35,38]
          callee: Identifier[35,36] name="y"
  body[1]: FunctionDeclaration[39,88]
    id: Identifier[48,49] name="g"
    params: Identifier[50,51] name="a"
    body: BlockStatement[52,88]
      body[0]: IfStatement[53,77]
        test: Identifier[56,57] name="a"
        consequent: BlockStatement[58,77]
          body[0]: ExpressionStatement[59,63]
            expression: CallExpression[59,62]
              callee: Identifier[59,60] name="x"
          body[1]: ReturnStatement[63,76]
            argument: UnaryExpression[70,76] prefix operator="void"
              argument: Literal[75,76] value=0 raw="0"
      body[1]: ReturnStatement[77,87]
        argument: CallExpression[84,87]
          callee: Identifier[84,85] name="y"
  body[2]: FunctionDeclaration[88,128]
    id: Identifier[97,98] name="h"
    params: Identifier[99,100] name="a"
    body: BlockStatement[101,128]
      body[0]: IfStatement[102,119]
        test: Identifier[105,106] name="a"
        consequent: BlockStatement[107,119]
          body[0]: ExpressionStatement[108,112]
            expression: CallExpression[108,111]
              callee: Identifier[108,109] name="x"
          body[1]: ReturnStatement[112,118]
      body[1]: IfStatement[119,127]
        test: Identifier[122,123] name="b"
        consequent: ExpressionStatement[124,127]
          expression: CallExpression[124,127]
            callee: Identifier[124,125] name="c"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  if (a) {
    x();
    z();
    return;
  }
  y();
}
function g(a) {
  if (a) {
    x();
    return void 0;
  }
  return y();
}
function h(a) {
  if (a) {
    x();
    return;
  }
  if (b) c();
}
```

## prints {"mode":"minify"}: code

```
function f(a){if(a){x();z();return}y()}function g(a){if(a){x();return void 0}return y()}function h(a){if(a){x();return}if(b)c()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(n){if(n)x(),z();else y()}function g(n){if(n)x();else return y()}function h(n){if(n)x();else b&&c()}
```

## prints {"mode":"copy"}: code

```
function f(a){if(a){x();z();return}y()}function g(a){if(a){x();return void 0}return y()}function h(a){if(a){x();return}if(b)c()}
```
