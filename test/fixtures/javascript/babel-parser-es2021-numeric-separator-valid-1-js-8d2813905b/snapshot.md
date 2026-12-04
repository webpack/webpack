## tokenizes: tokens

```
num[0,7]=11.11 end=7
```

## parses: tree

```
Program[0,7] sourceType="module"
  body: ExpressionStatement[0,7]
    expression: Literal[0,7] value=11.11 raw="1_1.1_1"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
11.11;
```
