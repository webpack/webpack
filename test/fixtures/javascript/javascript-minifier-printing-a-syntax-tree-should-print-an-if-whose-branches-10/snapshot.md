## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] var[14,17] name[18,19] ;[19,20] if[20,22] ([22,23] name[23,24] =[24,25] name[25,26] )[26,27] name[27,28] ([28,29] )[29,30] ;[30,31] else[31,35] name[36,37] ([37,38] )[38,39] ;[39,40] return[40,46] name[47,48] }[48,49] end=49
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
          id: Identifier[18,19] name="n"
      body[1]: IfStatement[20,40]
        test: AssignmentExpression[23,26] operator="="
          left: Identifier[23,24] name="n"
          right: Identifier[25,26] name="y"
        consequent: ExpressionStatement[27,31]
          expression: CallExpression[27,30]
            callee: Identifier[27,28] name="g"
        alternate: ExpressionStatement[36,40]
          expression: CallExpression[36,39]
            callee: Identifier[36,37] name="g"
      body[2]: ReturnStatement[40,48]
        argument: Identifier[47,48] name="n"
```

## prints {"mode":"beautify"}: code

```
function f(y) {
  var n;
  if (n = y) g(); else g();
  return n;
}
```

## prints {"mode":"minify"}: code

```
function f(y){var n;if(n=y)g();else g();return n}
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
function f(y){var n;return n=y,g(),n}
```

## prints {"mode":"copy"}: code

```
function f(y){var n;if(n=y)g();else g();return n}
```
