## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] var[14,17] name[18,19] =[19,20] {[20,21] }[21,22] .[22,23] name[23,24] ;[24,25] var[25,28] name[29,30] =[30,31] name[31,32] +/-[32,33] num[33,34] ;[34,35] name[35,36] ,[36,37] name[37,38] ([38,39] )[39,40] }[40,41] end=41
```

## parses: tree

```
Program[0,41] sourceType="module"
  body: FunctionDeclaration[0,41]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,41]
      body[0]: VariableDeclaration[14,25] kind="var"
        declarations: VariableDeclarator[18,24]
          id: Identifier[18,19] name="c"
          init: MemberExpression[20,24]
            object: ObjectExpression[20,22]
            property: Identifier[23,24] name="x"
      body[1]: VariableDeclaration[25,35] kind="var"
        declarations: VariableDeclarator[29,34]
          id: Identifier[29,30] name="b"
          init: BinaryExpression[31,34] operator="+"
            left: Identifier[31,32] name="c"
            right: Literal[33,34] value=1 raw="1"
      body[2]: ExpressionStatement[35,40]
        expression: SequenceExpression[35,40]
          expressions[0]: Identifier[35,36] name="b"
          expressions[1]: CallExpression[37,40]
            callee: Identifier[37,38] name="g"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  var c = {}.x;
  var b = c + 1;
  b, g();
}
```

## prints {"mode":"minify"}: code

```
function f(a){var c={}.x;var b=c+1;b,g()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(a){g()}
```

## prints {"mode":"copy"}: code

```
function f(a){var c={}.x;var b=c+1;b,g()}
```
