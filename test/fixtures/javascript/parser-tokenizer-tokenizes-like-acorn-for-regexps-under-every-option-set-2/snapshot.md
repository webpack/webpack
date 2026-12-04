## tokenizes: tokens

```
regexp[0,10|1,2|3,10]=/a/dgimsuy end=10
```

## parses: tree

```
Program[0,10] sourceType="module"
  body: ExpressionStatement[0,10]
    expression: Literal[0,10] raw="/a/dgimsuy"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
/a/dgimsuy;
```
