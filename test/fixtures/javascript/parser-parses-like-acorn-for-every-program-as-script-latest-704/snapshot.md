## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] *[6,7] name[7,10] name[11,12] ([12,13] )[13,14] {[15,16] }[16,17] }[18,19] ;[19,20] end=20
```

## parses: tree

```
undefined
```

## parses: errors

```
error[11,12]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:11)
```
