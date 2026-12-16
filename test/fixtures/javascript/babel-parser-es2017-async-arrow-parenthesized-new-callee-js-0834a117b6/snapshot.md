## tokenizes: tokens

```
new[0,3] ([4,5] name[5,10] ([11,12] )[12,13] =>[14,16] {[17,18] }[18,19] )[19,20] ;[20,21] new[22,25] ([26,27] name[27,32] name[33,34] =>[35,37] {[38,39] }[39,40] )[40,41] ([41,42] )[42,43] ;[43,44] end=45
```

## parses: tree

```
Program[0,45] sourceType="module"
  body[0]: ExpressionStatement[0,21]
    expression: NewExpression[0,20]
      callee: ArrowFunctionExpression[5,19] async
        body: BlockStatement[17,19]
  body[1]: ExpressionStatement[22,44]
    expression: NewExpression[22,43]
      callee: ArrowFunctionExpression[27,40] async
        params: Identifier[33,34] name="x"
        body: BlockStatement[38,40]
```

## prints {"mode":"beautify"}: code

```
new (async () => {})();
new (async (x) => {})();
```

## prints {"mode":"minify"}: code

```
new(async()=>{});new(async x=>{});
```

## prints {"mode":"copy"}: code

```
new (async () => {});
new (async x => {})();

```
