## tokenizes: tokens

```
([0,1] function[1,9] *[9,10] ([10,11] )[11,12] {[13,14] name[15,20] num[21,22] ;[22,23] }[24,25] )[25,26] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body: ExpressionStatement[0,26]
    expression: FunctionExpression[1,25] generator
      body: BlockStatement[13,25]
        body: ExpressionStatement[15,23]
          expression: YieldExpression[15,22]
            argument: Literal[21,22] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
(
  function* () {
    yield 3;
  }
);
```

## prints {"mode":"minify"}: code

```
(function*(){yield 3});
```

## prints {"mode":"copy"}: code

```
(function*() { yield 3; })

```
