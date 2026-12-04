## tokenizes: tokens

```
num[0,3]=0 ;[3,4] end=4
```

## parses: tree

```
Program[0,4] sourceType="module"
  body: ExpressionStatement[0,4]
    expression: Literal[0,3] value=0 raw="0x0"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
0;
```
