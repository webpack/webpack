## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,13] !/~[13,14] ;[14,15] privateId[18,20|19,20]="x" !/~[20,21] ;[21,22] name[25,33] name[34,35] !/~[35,36] ;[36,37] name[40,48] privateId[49,51|50,51]="a" !/~[51,52] ;[52,53] }[54,55] end=56
```

## parses: tree

```
undefined
```

## parses: errors

```
error[13,14]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (2:3)
```
