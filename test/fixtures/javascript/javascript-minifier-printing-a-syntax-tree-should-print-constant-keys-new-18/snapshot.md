## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[11,12] for[12,15] ([15,16] var[16,19] name[20,21] ;[21,22] ;[22,23] )[23,24] name[24,25] ([25,26] name[26,27] )[27,28] }[28,29] )[29,30] ([30,31] )[31,32] ;[32,33] name[33,34] ([34,35] )[35,36] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body[0]: ExpressionStatement[0,33]
    expression: CallExpression[0,32]
      callee: FunctionExpression[1,29]
        body: BlockStatement[11,29]
          body: ForStatement[12,28]
            init: VariableDeclaration[16,21] kind="var"
              declarations: VariableDeclarator[20,21]
                id: Identifier[20,21] name="i"
            body: ExpressionStatement[24,28]
              expression: CallExpression[24,28]
                callee: Identifier[24,25] name="g"
                arguments: Identifier[26,27] name="i"
  body[1]: ExpressionStatement[33,36]
    expression: CallExpression[33,36]
      callee: Identifier[33,34] name="h"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    for (var i; ;) g(i);
  }
)();
h();
```

## prints {"mode":"minify"}: code

```
(function(){for(var i;;)g(i)})();h();
```

## prints {"mode":"minify","compress":{"negate_iife":false},"mangle":{},"module":true}: code

```
for(var i;;)g(i);h();
```

## prints {"mode":"minify","compress":{},"mangle":{},"module":true,"format":{"wrap_iife":true}}: code

```
for(var i;;)g(i);h();
```

## prints {"mode":"copy"}: code

```
(function(){for(var i;;)g(i)})();h()
```
