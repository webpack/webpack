## tokenizes: tokens

```
class[0,5] name[6,9] {[10,11] privateId[14,16|15,16]="a" ;[16,17] name[21,27] ([27,28] )[28,29] {[30,31] for[36,39] ([40,41] var[41,44] name[45,46] =[47,48] privateId[49,51|50,51]="a" in[52,54] name[55,56] )[56,57] ;[57,58] }[61,62] }[63,64] end=65
```

## parses: tree

```
undefined
```

## parses: errors

```
error[49,51]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (5:17)
```
