## tokenizes: tokens

```
import[0,6] %[7,8] %[8,9] name[9,16] %[16,17] %[17,18] ,[18,19] *[20,21] name[22,24] %[25,26] %[26,27] name[27,31] %[31,32] %[32,33] name[34,38] string[39,45|40,44]="file" ;[45,46] end=47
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
