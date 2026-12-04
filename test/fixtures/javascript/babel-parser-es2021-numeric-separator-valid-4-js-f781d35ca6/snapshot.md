## tokenizes: tokens

```
num[0,4]=0.11 end=4
```

## parses: tree

```
Program[0,4] sourceType="module"
  body: ExpressionStatement[0,4]
    expression: Literal[0,4] value=0.11 raw=".1_1"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
.11;
```
