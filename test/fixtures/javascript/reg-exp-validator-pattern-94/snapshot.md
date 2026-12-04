## tokenizes: tokens

```
regexp[0,13|1,12]=/\u0041\u004/ ;[13,14] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: ExpressionStatement[0,14]
    expression: Literal[0,13] raw="/\\u0041\\u004/"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
/\u0041\u004/;
```
