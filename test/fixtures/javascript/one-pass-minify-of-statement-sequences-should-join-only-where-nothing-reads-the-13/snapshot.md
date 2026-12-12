## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] var[13,16] name[17,18] =[18,19] name[19,20] ([20,21] )[21,22] ;[22,23] var[23,26] name[27,28] =[28,29] name[29,30] ([30,31] )[31,32] ;[32,33] name[33,34] ([34,35] name[35,36] ,[36,37] name[37,38] )[38,39] ;[39,40] name[40,41] ([41,42] name[42,43] )[43,44] ;[44,45] return[45,51] name[52,53] }[53,54] end=54
```

## parses: tree

```
Program[0,54] sourceType="module"
  body: FunctionDeclaration[0,54]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,54]
      body[0]: VariableDeclaration[13,23] kind="var"
        declarations: VariableDeclarator[17,22]
          id: Identifier[17,18] name="x"
          init: CallExpression[19,22]
            callee: Identifier[19,20] name="g"
      body[1]: VariableDeclaration[23,33] kind="var"
        declarations: VariableDeclarator[27,32]
          id: Identifier[27,28] name="y"
          init: CallExpression[29,32]
            callee: Identifier[29,30] name="h"
      body[2]: ExpressionStatement[33,40]
        expression: CallExpression[33,39]
          callee: Identifier[33,34] name="a"
          arguments[0]: Identifier[35,36] name="x"
          arguments[1]: Identifier[37,38] name="y"
      body[3]: ExpressionStatement[40,45]
        expression: CallExpression[40,44]
          callee: Identifier[40,41] name="b"
          arguments: Identifier[42,43] name="x"
      body[4]: ReturnStatement[45,53]
        argument: Identifier[52,53] name="y"
```

## prints {"mode":"beautify"}: code

```
function f() {
  var x = g();
  var y = h();
  a(x, y);
  b(x);
  return y;
}
```

## prints {"mode":"minify"}: code

```
function f(){var x=g();var y=h();a(x,y);b(x);return y}
```

## prints {"mode":"beautify","compress":{}}: code

```
function f() {
  var r = g(), n = h();
  return a(r, n),
  b(r),
  n;
}
```

## prints {"mode":"copy"}: code

```
function f(){var x=g();var y=h();a(x,y);b(x);return y}
```
