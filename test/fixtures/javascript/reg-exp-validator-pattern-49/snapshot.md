## tokenizes: tokens

```
regexp[0,20|1,19]=/(?<\ud835\udcd1>a)/ ;[20,21] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: ExpressionStatement[0,21]
    expression: Literal[0,20] raw="/(?<\\ud835\\udcd1>a)/"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
/(?<\ud835\udcd1>a)/;
```
