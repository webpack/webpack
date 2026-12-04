## tokenizes: tokens

```
regexp[0,25|1,24]=/a{99999999999999999999}/ ;[25,26] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: ExpressionStatement[0,26]
    expression: Literal[0,25] raw="/a{99999999999999999999}/"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
/a{99999999999999999999}/;
```
