## tokenizes: tokens

```
num[0,4]=0n ;[4,5] end=6
```

## parses: tree

```
Program[0,6] sourceType="module"
  body: ExpressionStatement[0,5]
    expression: Literal[0,4] value=0n raw="0x0n"
```

## prints {"mode":"beautify"}: code

```
0x0n;
```

## prints {"mode":"minify"}: code

```
0n;
```

## prints {"mode":"copy"}: code

```
0x0n;

```
