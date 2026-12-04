## tokenizes: tokens

```
name[0,3] name[4,6] name[7,10] =[11,12] num[13,15] ;[15,16] ([17,18] {[18,19] name[20,21] :[21,22] name[23,24] name[25,27] name[28,31] =[32,33] num[34,38] }[39,40] =[41,42] name[43,44] )[44,45] ;[45,46] end=47
```

## parses: tree

```
undefined
```

## parses: errors

```
error[4,6]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:4)
```
