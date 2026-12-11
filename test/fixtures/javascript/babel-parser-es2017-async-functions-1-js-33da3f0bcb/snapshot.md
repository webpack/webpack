## tokenizes: tokens

```
name[0,5] ([6,7] )[7,8] =>[9,11] {[12,13] }[13,14] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: ExpressionStatement[0,14]
    expression: ArrowFunctionExpression[0,14] async
      body: BlockStatement[12,14]
```

## prints {"mode":"beautify"}: code

```
async () => {};
```

## prints {"mode":"minify"}: code

```
async()=>{};
```

## prints {"mode":"copy"}: code

```
async () => {}

```
