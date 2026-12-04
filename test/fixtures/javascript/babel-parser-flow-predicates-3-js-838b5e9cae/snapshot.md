## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] name[13,14] :[14,15] name[16,21] )[21,22] :[22,23] %[24,25] name[25,31] {[32,33] return[34,40] typeof[41,47] name[48,49] ==/!=/===/!==[50,53] string[54,62|55,61]="string" ;[62,63] }[64,65] ;[65,66] end=67
```

## parses: tree

```
undefined
```

## parses: errors

```
error[14,15]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:14)
```
