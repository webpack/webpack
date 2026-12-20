## tokenizes: tokens

```
([0,1] function[1,9] *[9,10] ([11,12] )[12,13] {[14,15] name[16,21] name[22,23] }[24,25] )[25,26] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: ExpressionStatement[0,26]
    expression: FunctionExpression[1,25] generator
      body: BlockStatement[14,25]
        body[0]: ExpressionStatement[16,21]
          expression: YieldExpression[16,21]
        body[1]: ExpressionStatement[22,23]
          expression: Identifier[22,23] name="v"
```

## prints {"mode":"beautify"}: code

```
(
  function* () {
    yield;
    v;
  }
);
```

## prints {"mode":"minify"}: code

```
(function*(){yield;v});
```

## prints {"mode":"copy"}: code

```
(function* () { yield
v })
```
