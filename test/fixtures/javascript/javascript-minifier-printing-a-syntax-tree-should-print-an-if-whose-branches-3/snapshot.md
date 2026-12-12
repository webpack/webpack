## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] var[14,17] name[18,19] ;[19,20] if[20,22] ([22,23] name[23,24] )[24,25] name[25,26] =[26,27] num[27,28] +/-[28,29] num[29,30] ;[30,31] else[31,35] name[36,37] =[37,38] num[38,39] ;[39,40] return[40,46] name[47,48] }[48,49] end=49
```

## parses: tree

```
Program[0,49] sourceType="module"
  body: FunctionDeclaration[0,49]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="y"
    body: BlockStatement[13,49]
      body[0]: VariableDeclaration[14,20] kind="var"
        declarations: VariableDeclarator[18,19]
          id: Identifier[18,19] name="x"
      body[1]: IfStatement[20,40]
        test: Identifier[23,24] name="y"
        consequent: ExpressionStatement[25,31]
          expression: AssignmentExpression[25,30] operator="="
            left: Identifier[25,26] name="x"
            right: BinaryExpression[27,30] operator="+"
              left: Literal[27,28] value=1 raw="1"
              right: Literal[29,30] value=1 raw="1"
        alternate: ExpressionStatement[36,40]
          expression: AssignmentExpression[36,39] operator="="
            left: Identifier[36,37] name="x"
            right: Literal[38,39] value=2 raw="2"
      body[2]: ReturnStatement[40,48]
        argument: Identifier[47,48] name="x"
```

## prints {"mode":"beautify"}: code

```
function f(y) {
  var x;
  if (y) x = 1 + 1; else x = 2;
  return x;
}
```

## prints {"mode":"minify"}: code

```
function f(y){var x;if(y)x=1+1;else x=2;return x}
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
function f(y){return 2}
```

## prints {"mode":"copy"}: code

```
function f(y){var x;if(y)x=1+1;else x=2;return x}
```
