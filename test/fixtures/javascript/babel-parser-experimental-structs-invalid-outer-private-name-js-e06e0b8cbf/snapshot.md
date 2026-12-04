## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,18] {[19,20] name[25,31] name[32,33] {[34,35] name[42,48] privateId[49,65|50,65]="privateProperty" ;[65,66] }[71,72] privateId[77,93|78,93]="privateProperty" in[94,96] name[97,98] ;[98,99] }[102,103] }[104,105] end=106
```

## parses: tree

```
undefined
```

## parses: errors

```
error[32,33]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (3:11)
```
