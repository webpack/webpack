## tokenizes: tokens

```
export[0,6] {[7,8] name[9,13] string[14,17|15,16]="a" }[18,19] ;[19,20] export[21,27] {[28,29] name[30,34] string[35,38|36,37]="b" name[39,41] name[42,43] }[44,45] ;[45,46] end=47
```

## parses: tree

```
undefined
```

## parses: errors

```
error[14,17]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:14)
```
