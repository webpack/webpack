## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[11,12] var[12,15] name[16,17] =[17,18] name[18,19] ([19,20] )[20,21] ;[21,22] name[22,23] ([23,24] name[24,25] )[25,26] }[26,27] )[27,28] ([28,29] )[29,30] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body: ExpressionStatement[0,30]
    expression: CallExpression[0,30]
      callee: FunctionExpression[1,27]
        body: BlockStatement[11,27]
          body[0]: VariableDeclaration[12,22] kind="var"
            declarations: VariableDeclarator[16,21]
              id: Identifier[16,17] name="a"
              init: CallExpression[18,21]
                callee: Identifier[18,19] name="f"
          body[1]: ExpressionStatement[22,26]
            expression: CallExpression[22,26]
              callee: Identifier[22,23] name="g"
              arguments: Identifier[24,25] name="a"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    var a = f();
    g(a);
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){var a=f();g(a)})();
```

## prints {"mode":"minify","compress":{"unused":false},"mangle":false}: code

```
!function(){var a=f();g(a)}();
```

## prints {"mode":"copy"}: code

```
(function(){var a=f();g(a)})()
```
