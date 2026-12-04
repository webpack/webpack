## tokenizes: tokens

```
name[0,5] |[6,7] </>/<=/>=[7,8] function[9,17] ([18,19] name[19,20] =[21,22] ^[23,24] )[24,25] {[26,27] return[28,34] name[35,36] ;[36,37] }[38,39] end=40
```

## parses: tree

```
undefined
```

## parses: errors

```
error[7,8]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:7)
```
