## tokenizes: tokens

```
([0,1] function[1,9] *[9,10] ([11,12] )[12,13] {[14,15] name[16,21] name[22,27] num[28,30] }[31,32] )[32,33] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: ExpressionStatement[0,33]
    expression: FunctionExpression[1,32] generator
      body: BlockStatement[14,32]
        body: ExpressionStatement[16,30]
          expression: YieldExpression[16,30]
            argument: YieldExpression[22,30]
              argument: Literal[28,30] value=10 raw="10"
```

## prints {"mode":"beautify"}: code

```
(
  function* () {
    yield yield 10;
  }
);
```

## prints {"mode":"minify"}: code

```
(function*(){yield yield 10});
```

## prints {"mode":"copy"}: code

```
(function* () { yield yield 10 })
```
