## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] name[16,17] :[17,18] switch[18,24] ([24,25] num[25,26] )[26,27] {[27,28] case[28,32] num[33,34] :[34,35] name[35,36] ([36,37] )[37,38] ;[38,39] for[39,42] ([42,43] ;[43,44] ;[44,45] )[45,46] if[46,48] ([48,49] name[49,50] ([50,51] )[51,52] )[52,53] break[53,58] name[59,60] ;[60,61] name[61,62] ([62,63] )[63,64] ;[64,65] case[65,69] num[70,71] :[71,72] name[72,73] ([73,74] )[74,75] ;[75,76] default[76,83] :[83,84] name[84,85] ([85,86] )[86,87] }[87,88] }[88,89] end=89
```

## parses: tree

```
Program[0,89] sourceType="module"
  body: FunctionDeclaration[0,89]
    id: Identifier[9,10] name="s"
    params[0]: Identifier[11,12] name="x"
    params[1]: Identifier[13,14] name="y"
    body: BlockStatement[15,89]
      body: LabeledStatement[16,88]
        label: Identifier[16,17] name="A"
        body: SwitchStatement[18,88]
          discriminant: Literal[25,26] value=1 raw="1"
          cases[0]: SwitchCase[28,65]
            test: Literal[33,34] value=1 raw="1"
            consequent[0]: ExpressionStatement[35,39]
              expression: CallExpression[35,38]
                callee: Identifier[35,36] name="x"
            consequent[1]: ForStatement[39,61]
              body: IfStatement[46,61]
                test: CallExpression[49,52]
                  callee: Identifier[49,50] name="y"
                consequent: BreakStatement[53,61]
                  label: Identifier[59,60] name="A"
            consequent[2]: ExpressionStatement[61,65]
              expression: CallExpression[61,64]
                callee: Identifier[61,62] name="y"
          cases[1]: SwitchCase[65,76]
            test: Literal[70,71] value=2 raw="2"
            consequent: ExpressionStatement[72,76]
              expression: CallExpression[72,75]
                callee: Identifier[72,73] name="x"
          cases[2]: SwitchCase[76,87]
            consequent: ExpressionStatement[84,87]
              expression: CallExpression[84,87]
                callee: Identifier[84,85] name="y"
```

## prints {"mode":"beautify"}: code

```
function s(x, y) {
  A: switch (1) {
    case 1:
      x();
      for (;;) if (y()) break A;
      y();
    case 2:
      x();
    default:
      y();
  }
}
```

## prints {"mode":"minify"}: code

```
function s(x,y){A:switch(1){case 1:x();for(;;)if(y())break A;y();case 2:x();default:y()}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function s(n,e){n:{for(n();;)if(e())break n;e(),n(),e()}}
```

## prints {"mode":"copy"}: code

```
function s(x,y){A:switch(1){case 1:x();for(;;)if(y())break A;y();case 2:x();default:y()}}
```
