## tokenizes: tokens

```
name[0,7] name[8,14] string[15,26|16,25]="test/sub1" {[27,28] import[31,37] name[38,42] {[43,44] name[45,56] }[57,58] name[59,63] string[64,77|65,76]="json-schema" ;[77,78] name[81,87] string[88,99|89,98]="test/sub2" {[100,101] export[106,112] {[113,114] name[115,126] }[127,128] }[131,132] }[133,134] end=135
```

## parses: tree

```
undefined
```

## parses: errors

```
error[8,14]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:8)
```
