## tokenizes: tokens

```
name[0,1] ?[2,3] name[4,9] ([10,11] name[11,12] )[12,13] :[14,15] name[16,17] =>[18,20] name[21,22] ;[22,23] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body: ExpressionStatement[0,23]
    expression: ConditionalExpression[0,22]
      test: Identifier[0,1] name="a"
      consequent: CallExpression[4,13]
        callee: Identifier[4,9] name="async"
        arguments: Identifier[11,12] name="b"
      alternate: ArrowFunctionExpression[16,22] expression
        params: Identifier[16,17] name="c"
        body: Identifier[21,22] name="d"
```

## prints {"mode":"beautify"}: code

```
a ? async(b) : (c) => d;
```

## prints {"mode":"minify"}: code

```
a?async(b):c=>d;
```

## prints {"mode":"copy"}: code

```
a ? async (b) : c => d;

```
