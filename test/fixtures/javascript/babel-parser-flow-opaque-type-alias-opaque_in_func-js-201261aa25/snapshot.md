## tokenizes: tokens

```
name[0,6] ([6,7] num[7,8] )[8,9] ;[9,10] end=11
```

## parses: tree

```
Program[0,11] sourceType="module"
  body: ExpressionStatement[0,10]
    expression: CallExpression[0,9]
      callee: Identifier[0,6] name="opaque"
      arguments: Literal[7,8] value=0 raw="0"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
opaque(0);
```
