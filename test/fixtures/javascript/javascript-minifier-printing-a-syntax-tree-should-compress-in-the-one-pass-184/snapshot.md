## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] var[14,17] name[18,19] =[19,20] ([20,21] name[21,22] ([22,23] )[23,24] ,[24,25] num[25,26] )[26,27] ;[27,28] name[28,29] ([29,30] name[30,31] )[31,32] }[32,33] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: FunctionDeclaration[0,33]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,33]
      body[0]: VariableDeclaration[14,28] kind="var"
        declarations: VariableDeclarator[18,27]
          id: Identifier[18,19] name="b"
          init: SequenceExpression[21,26]
            expressions[0]: CallExpression[21,24]
              callee: Identifier[21,22] name="a"
            expressions[1]: Literal[25,26] value=1 raw="1"
      body[1]: ExpressionStatement[28,32]
        expression: CallExpression[28,32]
          callee: Identifier[28,29] name="g"
          arguments: Identifier[30,31] name="b"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  var b = (a(), 1);
  g(b);
}
```

## prints {"mode":"minify"}: code

```
function f(a){var b=(a(),1);g(b)}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(a){g((a(),1))}
```

## prints {"mode":"copy"}: code

```
function f(a){var b=(a(),1);g(b)}
```
