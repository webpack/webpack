## tokenizes: tokens

```
switch[0,6] ([7,8] num[8,9] )[9,10] {[11,12] case[13,17] num[18,19] :[19,20] var[21,24] name[25,26] =[27,28] num[29,30] ;[30,31] case[32,36] num[37,38] :[38,39] name[40,47] .[47,48] name[48,51] ([51,52] name[52,53] )[53,54] ;[54,55] }[56,57] if[58,60] ([61,62] name[62,63] )[63,64] switch[65,71] ([72,73] num[73,74] )[74,75] {[76,77] case[78,82] num[83,84] :[84,85] var[86,89] name[90,91] =[92,93] num[94,95] ;[95,96] case[97,101] num[102,103] :[103,104] name[105,106] ([106,107] name[107,108] )[108,109] ;[109,110] }[111,112] function[113,121] name[122,123] ([123,124] )[124,125] {[126,127] switch[128,134] ([135,136] num[136,137] )[137,138] {[139,140] case[141,145] num[146,147] :[147,148] var[149,152] name[153,154] =[155,156] num[157,158] ;[158,159] default[160,167] :[167,168] name[169,170] ([170,171] )[171,172] ;[172,173] }[174,175] }[176,177] switch[178,184] ([185,186] num[186,187] )[187,188] {[189,190] case[191,195] num[196,197] :[197,198] var[199,202] name[203,204] =[205,206] num[207,208] ;[208,209] }[210,211] end=212
```

## parses: tree

```
Program[0,212] sourceType="module"
  body[0]: SwitchStatement[0,57]
    discriminant: Literal[8,9] value=1 raw="1"
    cases[0]: SwitchCase[13,31]
      test: Literal[18,19] value=0 raw="0"
      consequent: VariableDeclaration[21,31] kind="var"
        declarations: VariableDeclarator[25,30]
          id: Identifier[25,26] name="x"
          init: Literal[29,30] value=1 raw="1"
    cases[1]: SwitchCase[32,55]
      test: Literal[37,38] value=1 raw="1"
      consequent: ExpressionStatement[40,55]
        expression: CallExpression[40,54]
          callee: MemberExpression[40,51]
            object: Identifier[40,47] name="console"
            property: Identifier[48,51] name="log"
          arguments: Identifier[52,53] name="x"
  body[1]: IfStatement[58,112]
    test: Identifier[62,63] name="z"
    consequent: SwitchStatement[65,112]
      discriminant: Literal[73,74] value=1 raw="1"
      cases[0]: SwitchCase[78,96]
        test: Literal[83,84] value=0 raw="0"
        consequent: VariableDeclaration[86,96] kind="var"
          declarations: VariableDeclarator[90,95]
            id: Identifier[90,91] name="y"
            init: Literal[94,95] value=1 raw="1"
      cases[1]: SwitchCase[97,110]
        test: Literal[102,103] value=1 raw="1"
        consequent: ExpressionStatement[105,110]
          expression: CallExpression[105,109]
            callee: Identifier[105,106] name="g"
            arguments: Identifier[107,108] name="y"
  body[2]: FunctionDeclaration[113,177]
    id: Identifier[122,123] name="h"
    body: BlockStatement[126,177]
      body: SwitchStatement[128,175]
        discriminant: Literal[136,137] value=1 raw="1"
        cases[0]: SwitchCase[141,159]
          test: Literal[146,147] value=2 raw="2"
          consequent: VariableDeclaration[149,159] kind="var"
            declarations: VariableDeclarator[153,158]
              id: Identifier[153,154] name="q"
              init: Literal[157,158] value=3 raw="3"
        cases[1]: SwitchCase[160,173]
          consequent: ExpressionStatement[169,173]
            expression: CallExpression[169,172]
              callee: Identifier[169,170] name="k"
  body[3]: SwitchStatement[178,211]
    discriminant: Literal[186,187] value=2 raw="2"
    cases: SwitchCase[191,209]
      test: Literal[196,197] value=1 raw="1"
      consequent: VariableDeclaration[199,209] kind="var"
        declarations: VariableDeclarator[203,208]
          id: Identifier[203,204] name="w"
          init: Literal[207,208] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
switch (1) {
  case 0:
    var x = 1;
  case 1:
    console.log(x);
}
if (z) switch (1) {
  case 0:
    var y = 1;
  case 1:
    g(y);
}
function h() {
  switch (1) {
    case 2:
      var q = 3;
    default:
      k();
  }
}
switch (2) {
  case 1:
    var w = 0;
}
```

## prints {"mode":"minify"}: code

```
switch(1){case 0:var x=1;case 1:console.log(x)}if(z)switch(1){case 0:var y=1;case 1:g(y)}function h(){switch(1){case 2:var q=3;default:k()}}switch(2){case 1:var w=0}
```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020,"mangle":false}: code

```
var x,w;console.log(x);if(z){g(y);var y}function h(){k()}
```

## prints {"mode":"copy"}: code

```
switch (1) { case 0: var x = 1; case 1: console.log(x); }
if (z) switch (1) { case 0: var y = 1; case 1: g(y); }
function h() { switch (1) { case 2: var q = 3; default: k(); } }
switch (2) { case 1: var w = 0; }

```
