## tokenizes: tokens

```
name[0,5] ([6,7] )[7,8] =>[9,11] ([12,13] name[13,18] num[19,20] )[20,21] **[22,24] num[25,26] ;[26,27] end=28
```

## parses: tree

```
Program[0,28] sourceType="module"
  body: ExpressionStatement[0,27]
    expression: ArrowFunctionExpression[0,26] expression async
      body: BinaryExpression[12,26] operator="**"
        left: AwaitExpression[13,20]
          argument: Literal[19,20] value=5 raw="5"
        right: Literal[25,26] value=6 raw="6"
```

## prints {"mode":"beautify"}: code

```
async () => (await 5) ** 6;
```

## prints {"mode":"minify"}: code

```
async()=>(await 5)**6;
```

## prints {"mode":"copy"}: code

```
async () => (await 5) ** 6;

```
