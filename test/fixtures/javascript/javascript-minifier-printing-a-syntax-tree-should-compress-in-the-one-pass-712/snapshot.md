## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[11,12] var[12,15] name[16,17] =[17,18] name[18,19] ([19,20] )[20,21] ;[21,22] name[22,23] ([23,24] name[24,25] ,[25,26] name[26,27] )[27,28] }[28,29] )[29,30] ([30,31] )[31,32] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body: ExpressionStatement[0,32]
    expression: CallExpression[0,32]
      callee: FunctionExpression[1,29]
        body: BlockStatement[11,29]
          body[0]: VariableDeclaration[12,22] kind="var"
            declarations: VariableDeclarator[16,21]
              id: Identifier[16,17] name="a"
              init: CallExpression[18,21]
                callee: Identifier[18,19] name="f"
          body[1]: ExpressionStatement[22,28]
            expression: CallExpression[22,28]
              callee: Identifier[22,23] name="g"
              arguments[0]: Identifier[24,25] name="a"
              arguments[1]: Identifier[26,27] name="a"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    var a = f();
    g(a, a);
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){var a=f();g(a,a)})();
```

## prints {"mode":"minify","compress":{},"mangle":{"toplevel":false}}: code

```
!function(){var a=f();g(a,a)}();
```

## prints {"mode":"copy"}: code

```
(function(){var a=f();g(a,a)})()
```
