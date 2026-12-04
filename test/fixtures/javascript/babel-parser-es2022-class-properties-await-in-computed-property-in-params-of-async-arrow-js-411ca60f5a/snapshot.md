## tokenizes: tokens

```
name[0,5] ([5,6] name[7,8] =[9,10] class[11,16] {[17,18] [[19,20] name[20,25] ][25,26] =[27,28] name[29,30] }[31,32] )[32,33] =>[34,36] {[37,38] }[38,39] end=40
```

## parses: tree

```
undefined
```

## parses: errors

```
error[25,26]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:25)
```
