## tokenizes: tokens

```
import[0,6] name[7,8] name[9,13] string[14,17|15,16]="a" with[18,22] {[23,24] string[25,31|26,30]="type" :[31,32] string[33,39|34,38]="json" ,[39,40] [[41,42] name[42,43] ][43,44] :[44,45] num[46,47] }[48,49] ;[49,50] end=50
```

## parses: tree

```
undefined
```

## parses: errors

```
error[41,42]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:41)
```
