## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] ([8,9] name[9,10] :[10,11] name[12,17] )[17,18] :[18,19] %[20,21] name[22,28] =>[29,31] typeof[32,38] name[39,40] ==/!=/===/!==[41,44] string[45,53|46,52]="string" ;[53,54] end=55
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
