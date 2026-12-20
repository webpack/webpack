## tokenizes: tokens

```
name[0,5] ([6,7] )[7,8] =>[9,11] name[12,17] num[18,19] end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body: ExpressionStatement[0,19]
    expression: ArrowFunctionExpression[0,19] expression async
      body: AwaitExpression[12,19]
        argument: Literal[18,19] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
async () => await 1;
```

## prints {"mode":"minify"}: code

```
async()=>await 1;
```

## prints {"mode":"copy"}: code

```
async () => await
1
```
