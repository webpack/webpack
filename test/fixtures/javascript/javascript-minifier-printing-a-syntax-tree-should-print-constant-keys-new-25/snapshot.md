## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[11,12] if[12,14] ([14,15] name[15,16] )[16,17] {[17,18] name[18,21] name[22,23] =[23,24] name[24,25] ([25,26] )[26,27] ;[27,28] name[28,29] ([29,30] name[30,31] )[31,32] }[32,33] }[33,34] )[34,35] ([35,36] )[36,37] end=37
```

## parses: tree

```
Program[0,37] sourceType="module"
  body: ExpressionStatement[0,37]
    expression: CallExpression[0,37]
      callee: FunctionExpression[1,34]
        body: BlockStatement[11,34]
          body: IfStatement[12,33]
            test: Identifier[15,16] name="x"
            consequent: BlockStatement[17,33]
              body[0]: VariableDeclaration[18,28] kind="let"
                declarations: VariableDeclarator[22,27]
                  id: Identifier[22,23] name="y"
                  init: CallExpression[24,27]
                    callee: Identifier[24,25] name="g"
              body[1]: ExpressionStatement[28,32]
                expression: CallExpression[28,32]
                  callee: Identifier[28,29] name="h"
                  arguments: Identifier[30,31] name="y"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    if (x) {
      let y = g();
      h(y);
    }
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){if(x){let y=g();h(y)}})();
```

## prints {"mode":"minify","compress":{},"mangle":{},"module":false}: code

```
if(x){let f=g();h(f)}
```

## prints {"mode":"copy"}: code

```
(function(){if(x){let y=g();h(y)}})()
```
