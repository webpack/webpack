## tokenizes: tokens

```
name[0,5] ([6,7] [[7,8] ([8,9] name[9,10] )[10,11] ][11,12] =[13,14] name[15,20] )[20,21] =>[22,24] {[25,26] }[26,27] ;[27,28] end=29
```

## parses: tree

```
undefined
```

## parses: errors

```
error[20,21]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:20)
```
