## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[11,12] var[12,15] name[16,17] =[18,19] regexp[20,23|21,22]=/a/ ??[24,26] name[27,28] ([28,29] )[29,30] ;[30,31] name[32,33] ([33,34] )[34,35] }[35,36] )[36,37] ([37,38] )[38,39] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body: ExpressionStatement[0,39]
    expression: CallExpression[0,39]
      callee: FunctionExpression[1,36]
        body: BlockStatement[11,36]
          body[0]: VariableDeclaration[12,31] kind="var"
            declarations: VariableDeclarator[16,30]
              id: Identifier[16,17] name="x"
              init: LogicalExpression[20,30] operator="??"
                left: Literal[20,23] raw="/a/"
                right: CallExpression[27,30]
                  callee: Identifier[27,28] name="h"
          body[1]: ExpressionStatement[32,35]
            expression: CallExpression[32,35]
              callee: Identifier[32,33] name="g"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    var x = /a/ ?? h();
    g();
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){var x=/a/??h();g()})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
g();
```

## prints {"mode":"copy"}: code

```
(function(){var x = /a/ ?? h(); g()})()
```
