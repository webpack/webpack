## tokenizes: tokens

```
regexp[0,24|1,22|23,24]=/[\u{1F600}-\u{1F64F}]/u ;[24,25] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: ExpressionStatement[0,25]
    expression: Literal[0,24] raw="/[\\u{1F600}-\\u{1F64F}]/u"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
/[\u{1F600}-\u{1F64F}]/u;
```
