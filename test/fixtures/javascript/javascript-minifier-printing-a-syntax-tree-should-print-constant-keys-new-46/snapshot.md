## tokenizes: tokens

```
([0,1] ([1,2] )[2,3] =>[3,5] {[5,6] name[6,7] ([7,8] )[8,9] }[9,10] )[10,11] ([11,12] )[12,13] ;[13,14] name[14,15] ([15,16] )[16,17] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body[0]: ExpressionStatement[0,14]
    expression: CallExpression[0,13]
      callee: ArrowFunctionExpression[1,10]
        body: BlockStatement[5,10]
          body: ExpressionStatement[6,9]
            expression: CallExpression[6,9]
              callee: Identifier[6,7] name="g"
  body[1]: ExpressionStatement[14,17]
    expression: CallExpression[14,17]
      callee: Identifier[14,15] name="h"
```

## prints {"mode":"beautify"}: code

```
(
  () => {
    g();
  }
)();
h();
```

## prints {"mode":"minify"}: code

```
(()=>{g()})();h();
```

## prints {"mode":"minify","compress":{},"mangle":{},"module":false}: code

```
g(),h();
```

## prints {"mode":"copy"}: code

```
(()=>{g()})();h()
```
