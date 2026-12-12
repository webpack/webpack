## tokenizes: tokens

```
([0,1] name[1,6] ([6,7] )[7,8] =>[8,10] {[10,11] name[11,12] ([12,13] )[13,14] }[14,15] )[15,16] ([16,17] )[17,18] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: ExpressionStatement[0,18]
    expression: CallExpression[0,18]
      callee: ArrowFunctionExpression[1,15] async
        body: BlockStatement[10,15]
          body: ExpressionStatement[11,14]
            expression: CallExpression[11,14]
              callee: Identifier[11,12] name="f"
```

## prints {"mode":"beautify"}: code

```
(
  async () => {
    f();
  }
)();
```

## prints {"mode":"minify"}: code

```
(async()=>{f()})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
(async()=>{f()})();
```

## prints {"mode":"copy"}: code

```
(async()=>{f()})()
```
