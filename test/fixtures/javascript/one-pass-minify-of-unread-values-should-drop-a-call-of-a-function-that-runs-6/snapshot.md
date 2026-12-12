## tokenizes: tokens

```
([0,1] name[1,6] ([6,7] )[7,8] =>[8,10] num[10,11] )[11,12] ([12,13] )[13,14] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: ExpressionStatement[0,14]
    expression: CallExpression[0,14]
      callee: ArrowFunctionExpression[1,11] expression async
        body: Literal[10,11] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
(async () => 1)();
```

## prints {"mode":"minify"}: code

```
(async()=>1)();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
(async()=>1)();
```

## prints {"mode":"copy"}: code

```
(async()=>1)()
```
