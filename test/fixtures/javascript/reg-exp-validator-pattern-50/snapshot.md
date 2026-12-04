## tokenizes: tokens

```
regexp[0,17|1,16]=/(?<\u{1d4d1}>a)/ ;[17,18] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: ExpressionStatement[0,18]
    expression: Literal[0,17] raw="/(?<\\u{1d4d1}>a)/"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
/(?<\u{1d4d1}>a)/;
```
