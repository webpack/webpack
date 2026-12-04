## tokenizes: tokens

```
num[0,6]=0n ;[6,7] end=8
```

## parses: tree

```
Program[0,8] sourceType="module"
  body: ExpressionStatement[0,7]
    expression: Literal[0,6] value=0n raw="0b0_0n"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
0b00n;
```
