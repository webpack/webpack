## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] var[14,17] name[18,19] =[19,20] num[20,21] ;[21,22] if[22,24] ([24,25] ([25,26] name[26,27] ++/--[27,29] ,[29,30] name[30,31] )[31,32] )[32,33] name[33,34] ([34,35] )[35,36] ;[36,37] else[37,41] name[42,43] ([43,44] )[44,45] ;[45,46] return[46,52] name[53,54] }[54,55] end=55
```

## parses: tree

```
Program[0,55] sourceType="module"
  body: FunctionDeclaration[0,55]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="y"
    body: BlockStatement[13,55]
      body[0]: VariableDeclaration[14,22] kind="var"
        declarations: VariableDeclarator[18,21]
          id: Identifier[18,19] name="n"
          init: Literal[20,21] value=0 raw="0"
      body[1]: IfStatement[22,46]
        test: SequenceExpression[26,31]
          expressions[0]: UpdateExpression[26,29] operator="++"
            argument: Identifier[26,27] name="n"
          expressions[1]: Identifier[30,31] name="y"
        consequent: ExpressionStatement[33,37]
          expression: CallExpression[33,36]
            callee: Identifier[33,34] name="g"
        alternate: ExpressionStatement[42,46]
          expression: CallExpression[42,45]
            callee: Identifier[42,43] name="g"
      body[2]: ReturnStatement[46,54]
        argument: Identifier[53,54] name="n"
```

## prints {"mode":"beautify"}: code

```
function f(y) {
  var n = 0;
  if (n++, y) g(); else g();
  return n;
}
```

## prints {"mode":"minify"}: code

```
function f(y){var n=0;if(n++,y)g();else g();return n}
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
function f(y){var n=0;return n++,y,g(),n}
```

## prints {"mode":"copy"}: code

```
function f(y){var n=0;if((n++,y))g();else g();return n}
```
