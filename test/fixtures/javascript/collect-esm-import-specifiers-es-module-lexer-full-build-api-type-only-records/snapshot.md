## tokenizes: tokens

```
import[0,6] name[7,11] {[12,13] name[14,15] }[16,17] name[18,22] string[23,31|24,30]="./t.js" ;[31,32] export[33,39] name[40,44] {[45,46] name[47,48] }[49,50] name[51,55] string[56,64|57,63]="./u.js" ;[64,65] export[66,72] name[73,82] name[83,84] {[85,86] }[86,87] end=87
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
