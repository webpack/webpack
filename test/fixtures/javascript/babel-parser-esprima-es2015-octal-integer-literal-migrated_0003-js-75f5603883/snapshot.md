## tokenizes: tokens

```
num[0,3]=2 end=4
```

## parses: tree

```
Program[0,4] sourceType="module"
  body: ExpressionStatement[0,3]
    expression: Literal[0,3] value=2 raw="0o2"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
2;
```
