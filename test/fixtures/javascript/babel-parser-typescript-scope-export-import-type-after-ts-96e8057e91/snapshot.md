## tokenizes: tokens

```
export[0,6] {[7,8] name[9,10] ,[10,11] name[12,13] }[14,15] ;[15,16] import[17,23] name[24,28] {[29,30] name[31,32] }[33,34] name[35,39] string[40,43|41,42]="x" ;[43,44] import[45,51] {[52,53] name[54,58] name[59,60] }[61,62] name[63,67] string[68,71|69,70]="x" ;[71,72] end=73
```

## parses: tree

```
undefined
```

## parses: errors

```
error[29,30]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (2:12)
```
