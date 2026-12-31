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

## prints {"mode":"beautify"}: code

```
0b00n;
```

## prints {"mode":"minify"}: code

```
0n;
```

## prints {"mode":"copy"}: code

```
0b0_0n;

```
