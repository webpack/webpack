## tokenizes: tokens

```
do[0,2] name[3,6] [[7,8] name[8,9] ][9,10] =[11,12] num[13,14] while[15,20] ([21,22] false[22,27] )[27,28] ;[28,29] end=30
```

## parses: tree

```
undefined
```

## parses: errors

```
error[3,6]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:3)
```
