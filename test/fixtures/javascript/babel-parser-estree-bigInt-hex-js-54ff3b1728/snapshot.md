## tokenizes: tokens

```
num[0,4]=15n ;[4,5] end=6
```

## parses: tree

```
Program[0,6] sourceType="module"
  body: ExpressionStatement[0,5]
    expression: Literal[0,4] value=15n raw="0xFn"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
0xFn;
```
