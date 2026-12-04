## tokenizes: tokens

```
var[0,3] name[4,5] :[6,7] [[8,9] name[9,15] ,[15,16] name[17,23] ][23,24] =[25,26] [[27,28] num[28,31] ,[31,32] string[33,39|34,38]="duck" ][39,40] ;[40,41] end=41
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
