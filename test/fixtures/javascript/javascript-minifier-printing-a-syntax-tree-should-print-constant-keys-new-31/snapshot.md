## tokenizes: tokens

```
([0,1] ([1,2] )[2,3] =>[3,5] {[5,6] for[6,9] ([9,10] ;[10,11] ;[11,12] )[12,13] {[13,14] var[14,17] name[18,19] =[19,20] name[20,21] ([21,22] )[22,23] ;[23,24] name[24,25] ([25,26] name[26,27] ,[27,28] name[28,29] )[29,30] }[30,31] }[31,32] )[32,33] ([33,34] )[34,35] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body: ExpressionStatement[0,35]
    expression: CallExpression[0,35]
      callee: ArrowFunctionExpression[1,32]
        body: BlockStatement[5,32]
          body: ForStatement[6,31]
            body: BlockStatement[13,31]
              body[0]: VariableDeclaration[14,24] kind="var"
                declarations: VariableDeclarator[18,23]
                  id: Identifier[18,19] name="a"
                  init: CallExpression[20,23]
                    callee: Identifier[20,21] name="g"
              body[1]: ExpressionStatement[24,30]
                expression: CallExpression[24,30]
                  callee: Identifier[24,25] name="h"
                  arguments[0]: Identifier[26,27] name="a"
                  arguments[1]: Identifier[28,29] name="a"
```

## prints {"mode":"beautify"}: code

```
(
  () => {
    for (;;) {
      var a = g();
      h(a, a);
    }
  }
)();
```

## prints {"mode":"minify"}: code

```
(()=>{for(;;){var a=g();h(a,a)}})();
```

## prints {"mode":"minify","compress":{},"mangle":{},"module":false}: code

```
(()=>{for(;;){var a=g();h(a,a)}})();
```

## prints {"mode":"copy"}: code

```
(()=>{for(;;){var a=g();h(a,a)}})()
```
