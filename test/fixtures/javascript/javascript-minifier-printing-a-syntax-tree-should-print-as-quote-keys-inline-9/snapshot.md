## tokenizes: tokens

```
name[0,1] ([2,3] name[4,5] )[6,7] end=7
```

## parses: tree

```
Program[0,7] sourceType="module"
  body: ExpressionStatement[0,7]
    expression: CallExpression[0,7]
      callee: Identifier[0,1] name="a"
      arguments: Identifier[4,5] name="b"
```

## prints {"mode":"beautify"}: code

```
a(b);
```

## prints {"mode":"copy"}: code

```
a ( b )
```

## prints {"mode":"minify","inlinesNames":true,"map":true}: map

```
1:0 a( <- 1:0 a
1:2 b); <- 1:4 b
```
