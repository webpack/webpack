## tokenizes: tokens

```
regexp[0,4|1,2|3,4]=/a/v end=4
```

## parses: tree

```
Program[0,4] sourceType="module"
  body: ExpressionStatement[0,4]
    expression: Literal[0,4] raw="/a/v"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
/a/v;
```
