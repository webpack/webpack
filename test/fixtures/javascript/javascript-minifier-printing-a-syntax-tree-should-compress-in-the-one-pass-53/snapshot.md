## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] var[15,18] name[19,20] ;[20,21] name[22,23] =[24,25] name[26,27] ([27,28] )[28,29] ;[29,30] name[31,32] ([32,33] ...[33,36] name[36,37] )[37,38] }[39,40] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body: FunctionDeclaration[0,40]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="H"
    body: BlockStatement[13,40]
      body[0]: VariableDeclaration[15,21] kind="var"
        declarations: VariableDeclarator[19,20]
          id: Identifier[19,20] name="x"
      body[1]: ExpressionStatement[22,30]
        expression: AssignmentExpression[22,29] operator="="
          left: Identifier[22,23] name="x"
          right: CallExpression[26,29]
            callee: Identifier[26,27] name="g"
      body[2]: ExpressionStatement[31,38]
        expression: CallExpression[31,38]
          callee: Identifier[31,32] name="H"
          arguments: SpreadElement[33,37]
            argument: Identifier[36,37] name="x"
```

## prints {"mode":"beautify"}: code

```
function f(H) {
  var x;
  x = g();
  H(...x);
}
```

## prints {"mode":"minify"}: code

```
function f(H){var x;x=g();H(...x)}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(x){x(...g())}
```

## prints {"mode":"copy"}: code

```
function f(H){ var x; x = g(); H(...x) }
```
