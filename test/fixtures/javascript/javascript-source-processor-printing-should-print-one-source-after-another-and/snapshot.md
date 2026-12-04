## tokenizes: tokens

```
name[0,1] ([2,3] num[4,5] )[6,7] end=7
```

## parses: tree

```
Program[0,7] sourceType="module"
  body: ExpressionStatement[0,7]
    expression: CallExpression[0,7]
      callee: Identifier[0,1] name="a"
      arguments: Literal[4,5] value=1 raw="1"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
a(1);
```

## prints {"mode":"minify","source":"in.js"}: code

```
a(1);
```
