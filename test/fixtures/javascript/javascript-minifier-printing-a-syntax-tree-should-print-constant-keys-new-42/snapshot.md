## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] var[14,17] name[18,19] =[19,20] ([20,21] num[21,22] ,[22,23] name[23,24] .[24,25] name[25,26] )[26,27] ;[27,28] name[28,29] ([29,30] )[30,31] }[31,32] function[32,40] name[41,42] ([42,43] name[43,44] )[44,45] {[45,46] var[46,49] name[50,51] =[51,52] ([52,53] num[53,54] ,[54,55] name[55,59] )[59,60] ;[60,61] name[61,62] ([62,63] name[63,64] )[64,65] }[65,66] end=66
```

## parses: tree

```
Program[0,66] sourceType="module"
  body[0]: FunctionDeclaration[0,32]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,32]
      body[0]: VariableDeclaration[14,28] kind="var"
        declarations: VariableDeclarator[18,27]
          id: Identifier[18,19] name="x"
          init: SequenceExpression[21,26]
            expressions[0]: Literal[21,22] value=0 raw="0"
            expressions[1]: MemberExpression[23,26]
              object: Identifier[23,24] name="a"
              property: Identifier[25,26] name="b"
      body[1]: ExpressionStatement[28,31]
        expression: CallExpression[28,31]
          callee: Identifier[28,29] name="x"
  body[1]: FunctionDeclaration[32,66]
    id: Identifier[41,42] name="g"
    params: Identifier[43,44] name="s"
    body: BlockStatement[45,66]
      body[0]: VariableDeclaration[46,61] kind="var"
        declarations: VariableDeclarator[50,60]
          id: Identifier[50,51] name="e"
          init: SequenceExpression[53,59]
            expressions[0]: Literal[53,54] value=0 raw="0"
            expressions[1]: Identifier[55,59] name="eval"
      body[1]: ExpressionStatement[61,65]
        expression: CallExpression[61,65]
          callee: Identifier[61,62] name="e"
          arguments: Identifier[63,64] name="s"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  var x = (0, a.b);
  x();
}
function g(s) {
  var e = (0, eval);
  e(s);
}
```

## prints {"mode":"minify"}: code

```
function f(a){var x=(0,a.b);x()}function g(s){var e=(0,eval);e(s)}
```

## prints {"mode":"minify","compress":{},"mangle":{},"module":false}: code

```
function f(a){(0,a.b)()}function g(a){(0,eval)(a)}
```

## prints {"mode":"copy"}: code

```
function f(a){var x=(0,a.b);x()}function g(s){var e=(0,eval);e(s)}
```
