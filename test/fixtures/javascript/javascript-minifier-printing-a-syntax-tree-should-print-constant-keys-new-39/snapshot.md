## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] if[13,15] ([15,16] name[16,17] )[17,18] {[18,19] name[19,20] ([20,21] )[21,22] ;[22,23] return[23,29] num[30,31] }[31,32] else[32,36] {[36,37] name[37,38] ([38,39] )[39,40] ;[40,41] return[41,47] num[48,49] }[49,50] }[50,51] function[51,59] name[60,61] ([61,62] )[62,63] {[63,64] if[64,66] ([66,67] name[67,68] )[68,69] {[69,70] name[70,71] ([71,72] )[72,73] ;[73,74] return[74,80] function[81,89] ([89,90] )[90,91] {[91,92] if[92,94] ([94,95] name[95,96] )[96,97] name[97,98] ([98,99] )[99,100] }[100,101] }[101,102] else[102,106] if[107,109] ([109,110] name[110,111] )[111,112] {[112,113] name[113,114] ([114,115] )[115,116] ;[116,117] return[117,123] num[124,125] }[125,126] else[126,130] name[131,132] ([132,133] )[133,134] }[134,135] end=135
```

## parses: tree

```
Program[0,135] sourceType="module"
  body[0]: FunctionDeclaration[0,51]
    id: Identifier[9,10] name="x"
    body: BlockStatement[12,51]
      body: IfStatement[13,50]
        test: Identifier[16,17] name="c"
        consequent: BlockStatement[18,32]
          body[0]: ExpressionStatement[19,23]
            expression: CallExpression[19,22]
              callee: Identifier[19,20] name="k"
          body[1]: ReturnStatement[23,31]
            argument: Literal[30,31] value=1 raw="1"
        alternate: BlockStatement[36,50]
          body[0]: ExpressionStatement[37,41]
            expression: CallExpression[37,40]
              callee: Identifier[37,38] name="h"
          body[1]: ReturnStatement[41,49]
            argument: Literal[48,49] value=2 raw="2"
  body[1]: FunctionDeclaration[51,135]
    id: Identifier[60,61] name="y"
    body: BlockStatement[63,135]
      body: IfStatement[64,134]
        test: Identifier[67,68] name="c"
        consequent: BlockStatement[69,102]
          body[0]: ExpressionStatement[70,74]
            expression: CallExpression[70,73]
              callee: Identifier[70,71] name="k"
          body[1]: ReturnStatement[74,101]
            argument: FunctionExpression[81,101]
              body: BlockStatement[91,101]
                body: IfStatement[92,100]
                  test: Identifier[95,96] name="a"
                  consequent: ExpressionStatement[97,100]
                    expression: CallExpression[97,100]
                      callee: Identifier[97,98] name="b"
        alternate: IfStatement[107,134]
          test: Identifier[110,111] name="d"
          consequent: BlockStatement[112,126]
            body[0]: ExpressionStatement[113,117]
              expression: CallExpression[113,116]
                callee: Identifier[113,114] name="k"
            body[1]: ReturnStatement[117,125]
              argument: Literal[124,125] value=3 raw="3"
          alternate: ExpressionStatement[131,134]
            expression: CallExpression[131,134]
              callee: Identifier[131,132] name="g"
```

## prints {"mode":"beautify"}: code

```
function x() {
  if (c) {
    k();
    return 1;
  } else {
    h();
    return 2;
  }
}
function y() {
  if (c) {
    k();
    return function() {
      if (a) b();
    };
  } else if (d) {
    k();
    return 3;
  } else g();
}
```

## prints {"mode":"minify"}: code

```
function x(){if(c){k();return 1}else{h();return 2}}function y(){if(c){k();return function(){if(a)b()}}else if(d){k();return 3}else g()}
```

## prints {"mode":"minify","compress":{},"mangle":{},"module":false}: code

```
function x(){return c?(k(),1):(h(),2)}function y(){if(c)return k(),function(){if(a)b()};if(d)return k(),3;g()}
```

## prints {"mode":"copy"}: code

```
function x(){if(c){k();return 1}else{h();return 2}}function y(){if(c){k();return function(){if(a)b()}}else if(d){k();return 3}else g()}
```
