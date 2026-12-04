## tokenizes: tokens

```
regexp[0,8|1,6|7,8]=/\p{L}/v ;[8,9] end=9
```

## parses: tree

```
Program[0,9] sourceType="module"
  body: ExpressionStatement[0,9]
    expression: Literal[0,8] raw="/\\p{L}/v"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
/\p{L}/v;
```
