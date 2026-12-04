## tokenizes: tokens

```
var[0,3] name[4,5] :[6,7] {[8,9] name[10,11] :[11,12] name[13,19] {[19,20] name[21,22] :[22,23] name[24,30] }[31,32] }[33,34] =[35,36] {[37,38] name[39,40] :[40,41] num[42,43] ,[43,44] name[45,46] :[46,47] string[48,53|49,52]="foo" }[54,55] ;[55,56] end=57
```

## parses: tree

```
undefined
```

## parses: errors

```
error[6,7]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:6)
```
