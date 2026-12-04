## tokenizes: tokens

```
import[0,6] {[7,8] name[9,13] name[14,15] }[16,17] name[18,20] name[21,23] name[24,28] string[29,32|30,31]="x" ;[32,33] export[34,40] {[41,42] name[43,47] name[48,49] }[50,51] name[52,54] name[55,58] name[59,63] string[64,67|65,66]="x" ;[67,68] end=69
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
