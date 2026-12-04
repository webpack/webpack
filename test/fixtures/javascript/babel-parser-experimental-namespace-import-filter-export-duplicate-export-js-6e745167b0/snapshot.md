## tokenizes: tokens

```
export[0,6] *[7,8] name[9,11] name[12,14] name[15,19] string[20,23|21,22]="y" ;[23,24] export[25,31] {[32,33] name[34,35] }[36,37] name[38,40] name[41,43] name[44,48] string[49,52|50,51]="x" ;[52,53] end=54
```

## parses: tree

```
undefined
```

## parses: errors

```
error[38,40]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (2:13)
```
