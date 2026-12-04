## tokenizes: tokens

```
name[0,5] ([6,7] [[7,8] ([8,9] name[9,10] )[10,11] ][11,12] =[13,14] num[15,16] ,[16,17] name[18,23] )[23,24] =>[25,27] {[28,29] }[29,30] ;[30,31] end=32
```

## parses: tree

```
undefined
```

## parses: errors

```
error[23,24]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:23)
```
