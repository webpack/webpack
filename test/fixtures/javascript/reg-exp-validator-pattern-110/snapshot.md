## tokenizes: tokens

```
regexp[0,12|1,10|11,12]=/\u{1F600}/v ;[12,13] end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: ExpressionStatement[0,13]
    expression: Literal[0,12] raw="/\\u{1F600}/v"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
/\u{1F600}/v;
```
