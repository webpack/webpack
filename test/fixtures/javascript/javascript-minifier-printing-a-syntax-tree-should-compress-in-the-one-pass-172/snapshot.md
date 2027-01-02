## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] var[14,17] name[18,19] =[19,20] function[20,28] ([28,29] )[29,30] {[30,31] }[31,32] .[32,33] name[33,34] +/-[34,35] name[35,36] ;[36,37] name[37,38] ,[38,39] name[39,40] ([40,41] )[41,42] }[42,43] end=43
```

## parses: tree

```
Program[0,43] sourceType="module"
  body: FunctionDeclaration[0,43]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,43]
      body[0]: VariableDeclaration[14,37] kind="var"
        declarations: VariableDeclarator[18,36]
          id: Identifier[18,19] name="b"
          init: BinaryExpression[20,36] operator="+"
            left: MemberExpression[20,34]
              object: FunctionExpression[20,32]
                body: BlockStatement[30,32]
              property: Identifier[33,34] name="x"
            right: Identifier[35,36] name="a"
      body[1]: ExpressionStatement[37,42]
        expression: SequenceExpression[37,42]
          expressions[0]: Identifier[37,38] name="b"
          expressions[1]: CallExpression[39,42]
            callee: Identifier[39,40] name="g"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  var b = function () {}.x + a;
  b, g();
}
```

## prints {"mode":"minify"}: code

```
function f(a){var b=function(){}.x+a;b,g()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(n){(function(){}).x+n,g()}
```

## prints {"mode":"copy"}: code

```
function f(a){var b=function(){}.x+a;b,g()}
```
