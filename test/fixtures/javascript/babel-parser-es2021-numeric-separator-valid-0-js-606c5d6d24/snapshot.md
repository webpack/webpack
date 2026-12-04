## tokenizes: tokens

```
num[0,3]=11 end=3
```

## parses: tree

```
Program[0,3] sourceType="module"
  body: ExpressionStatement[0,3]
    expression: Literal[0,3] value=11 raw="1_1"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
11;
```
