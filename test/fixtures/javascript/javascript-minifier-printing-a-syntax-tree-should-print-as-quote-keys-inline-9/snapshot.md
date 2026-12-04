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

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
a(b);
```

## prints {"mode":"minify","inlinesNames":true,"source":"in.js"}: code

```
a(b);
```
