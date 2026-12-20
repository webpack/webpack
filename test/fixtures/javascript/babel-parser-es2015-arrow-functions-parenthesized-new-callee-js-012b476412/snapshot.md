## tokenizes: tokens

```
new[0,3] ([4,5] ([5,6] )[6,7] =>[8,10] {[11,12] }[12,13] )[13,14] ;[14,15] new[16,19] ([20,21] name[21,22] =>[23,25] {[26,27] }[27,28] )[28,29] ([29,30] )[30,31] ;[31,32] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body[0]: ExpressionStatement[0,15]
    expression: NewExpression[0,14]
      callee: ArrowFunctionExpression[5,13]
        body: BlockStatement[11,13]
  body[1]: ExpressionStatement[16,32]
    expression: NewExpression[16,31]
      callee: ArrowFunctionExpression[21,28]
        params: Identifier[21,22] name="x"
        body: BlockStatement[26,28]
```

## prints {"mode":"beautify"}: code

```
new (() => {})();
new ((x) => {})();
```

## prints {"mode":"minify"}: code

```
new(()=>{});new(x=>{});
```

## prints {"mode":"copy"}: code

```
new (() => {});
new (x => {})();

```
