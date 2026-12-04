## tokenizes: tokens

```
regexp[0,23|1,22]=/(?<name>a)|(?<name>b)/ ;[23,24] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body: ExpressionStatement[0,24]
    expression: Literal[0,23] raw="/(?<name>a)|(?<name>b)/"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
/(?<name>a)|(?<name>b)/;
```
