## tokenizes: tokens

```
num[0,4]=100n end=5
```

## parses: tree

```
Program[0,5] sourceType="module"
  body: ExpressionStatement[0,4]
    expression: Literal[0,4] value=100n raw="100n"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
100n;
```
