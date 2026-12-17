## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] return[15,21] ;[21,22] var[23,26] name[27,28] ;[28,29] name[30,31] ([31,32] )[32,33] }[34,35] )[35,36] ([36,37] )[37,38] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body: ExpressionStatement[0,38]
    expression: CallExpression[0,38]
      callee: FunctionExpression[1,35]
        body: BlockStatement[13,35]
          body[0]: ReturnStatement[15,22]
          body[1]: VariableDeclaration[23,29] kind="var"
            declarations: VariableDeclarator[27,28]
              id: Identifier[27,28] name="a"
          body[2]: ExpressionStatement[30,33]
            expression: CallExpression[30,33]
              callee: Identifier[30,31] name="x"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    return;
    var a;
    x();
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){return;var a;x()})();
```

## prints {"mode":"copy"}: code

```
(function () { return; var a; x() })()

```
