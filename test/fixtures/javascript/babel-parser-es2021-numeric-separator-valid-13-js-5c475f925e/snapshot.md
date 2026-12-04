## tokenizes: tokens

```
num[0,7]=3 end=7
```

## parses: tree

```
Program[0,7] sourceType="module"
  body: ExpressionStatement[0,7]
    expression: Literal[0,7] value=3 raw="0b0_1_1"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
3;
```
