## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] ([8,9] name[9,10] :[10,11] name[12,17] )[17,18] :[18,19] %[20,21] name[21,27] =>[28,30] typeof[31,37] name[38,39] ==/!=/===/!==[40,43] string[44,52|45,51]="string" ;[52,53] end=54
```

## parses: tree

```
undefined
```

## parses: errors

```
error[10,11]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:10)
```
