## tokenizes: tokens

```
import[0,6] *[7,8] name[9,11] %[12,13] %[13,14] name[14,18] %[18,19] %[19,20] name[21,25] string[26,32|27,31]="file" ;[32,33] end=34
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
