## tokenizes: tokens

```
import[0,6] name[7,11] {[12,13] name[14,15] }[16,17] name[18,20] name[21,23] name[24,28] string[29,32|30,31]="x" ;[32,33] export[34,40] {[41,42] name[43,44] }[45,46] name[47,49] name[50,53] name[54,58] string[59,62|60,61]="x" ;[62,63] end=64
```

## parses: tree

```
undefined
```

## parses: errors

```
error[12,13]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:12)
```
