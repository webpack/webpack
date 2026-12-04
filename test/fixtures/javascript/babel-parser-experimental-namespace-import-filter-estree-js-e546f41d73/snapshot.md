## tokenizes: tokens

```
export[0,6] {[7,8] name[9,10] }[11,12] name[13,15] name[16,18] name[19,23] string[24,27|25,26]="x" ;[27,28] import[29,35] {[36,37] name[38,39] }[40,41] name[42,44] name[45,48] name[49,53] string[54,57|55,56]="x" ;[57,58] end=59
```

## parses: tree

```
undefined
```

## parses: errors

```
error[13,15]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:13)
```
