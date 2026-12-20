## tokenizes: tokens

```
export[0,6] name[7,12] {[13,14] name[15,16] }[17,18] name[19,23] string[24,27|25,26]="x" ;[27,28] export[29,35] name[36,41] *[42,43] name[44,46] name[47,48] name[49,53] string[54,57|55,56]="y" ;[57,58] end=59
```

## parses: tree

```
undefined
```

## parses: errors

```
error[7,12]:unexpected-token
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (1:7)
```
