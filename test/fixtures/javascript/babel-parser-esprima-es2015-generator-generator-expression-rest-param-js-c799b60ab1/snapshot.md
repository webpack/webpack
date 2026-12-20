## tokenizes: tokens

```
([0,1] function[1,9] *[9,10] ([10,11] ...[11,14] name[14,15] )[15,16] {[17,18] }[18,19] )[19,20] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: ExpressionStatement[0,20]
    expression: FunctionExpression[1,19] generator
      params: RestElement[11,15]
        argument: Identifier[14,15] name="x"
      body: BlockStatement[17,19]
```

## prints {"mode":"beautify"}: code

```
(function* (...x) {});
```

## prints {"mode":"minify"}: code

```
(function*(...x){});
```

## prints {"mode":"copy"}: code

```
(function*(...x) {})

```
