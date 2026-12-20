## tokenizes: tokens

```
name[0,1] *[2,3] regexp[4,7|5,6]=/b/ end=8
```

## parses: tree

```
Program[0,8] sourceType="module"
  body: ExpressionStatement[0,7]
    expression: BinaryExpression[0,7] operator="*"
      left: Identifier[0,1] name="a"
      right: Literal[4,7] raw="/b/"
```

## prints {"mode":"beautify"}: code

```
a * /b/;
```

## prints {"mode":"minify"}: code

```
a*/b/;
```

## prints {"mode":"copy"}: code

```
a * /b/

```
