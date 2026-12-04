## tokenizes: tokens

```
name[0,5] |[6,7] </>/<=/>=[7,8] new[9,12] ([13,14] class[14,19] name[20,25] {[26,27] privateId[30,39|31,39]="property" ;[39,40] name[44,50] ([51,52] )[52,53] {[54,55] return[60,66] %[67,68] +/-[69,70] this[71,75] .[75,76] privateId[76,85|77,85]="property" ;[85,86] }[89,90] }[91,92] )[92,93] ;[93,94] end=95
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
