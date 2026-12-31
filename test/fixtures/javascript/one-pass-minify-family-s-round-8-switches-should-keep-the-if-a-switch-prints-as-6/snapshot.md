## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] var[14,17] name[18,19] =[19,20] name[20,21] ([21,22] )[22,23] ;[23,24] switch[24,30] ([30,31] name[31,32] )[32,33] {[33,34] case[34,38] num[39,40] :[40,41] name[41,42] =[42,43] name[43,44] +/-[44,45] num[45,46] ;[46,47] break[47,52] ;[52,53] default[53,60] :[60,61] name[61,62] =[62,63] name[63,64] }[64,65] return[65,71] name[72,73] }[73,74] end=74
```

## parses: tree

```
Program[0,74] sourceType="module"
  body: FunctionDeclaration[0,74]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,74]
      body[0]: VariableDeclaration[14,24] kind="var"
        declarations: VariableDeclarator[18,23]
          id: Identifier[18,19] name="y"
          init: CallExpression[20,23]
            callee: Identifier[20,21] name="g"
      body[1]: SwitchStatement[24,65]
        discriminant: Identifier[31,32] name="a"
        cases[0]: SwitchCase[34,53]
          test: Literal[39,40] value=1 raw="1"
          consequent[0]: ExpressionStatement[41,47]
            expression: AssignmentExpression[41,46] operator="="
              left: Identifier[41,42] name="y"
              right: BinaryExpression[43,46] operator="+"
                left: Identifier[43,44] name="y"
                right: Literal[45,46] value=1 raw="1"
          consequent[1]: BreakStatement[47,53]
        cases[1]: SwitchCase[53,64]
          consequent: ExpressionStatement[61,64]
            expression: AssignmentExpression[61,64] operator="="
              left: Identifier[61,62] name="y"
              right: Identifier[63,64] name="b"
      body[2]: ReturnStatement[65,73]
        argument: Identifier[72,73] name="y"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  var y = g();
  switch (a) {
    case 1:
      y = y + 1;
      break;
    default:
      y = b;
  }
  return y;
}
```

## prints {"mode":"minify"}: code

```
function f(a){var y=g();switch(a){case 1:y=y+1;break;default:y=b}return y}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(a){var y=g();return y=a===1?y+1:b}
```

## prints {"mode":"copy"}: code

```
function f(a){var y=g();switch(a){case 1:y=y+1;break;default:y=b}return y}
```
