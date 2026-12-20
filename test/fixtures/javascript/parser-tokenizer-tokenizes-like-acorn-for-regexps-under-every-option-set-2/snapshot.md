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

## prints {"mode":"beautify"}: code

```
/a/dgimsuy;
```

## prints {"mode":"copy"}: code

```
/a/dgimsuy
```
