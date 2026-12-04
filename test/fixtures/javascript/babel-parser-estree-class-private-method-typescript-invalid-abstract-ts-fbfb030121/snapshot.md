## tokenizes: tokens

```
name[0,8] class[9,14] name[15,30] {[31,32] name[35,43] privateId[44,48|45,48]="foo" ([48,49] name[49,53] :[53,54] name[55,61] )[61,62] :[62,63] name[64,71] ;[71,72] }[73,74] end=75
```

## parses: tree

```
undefined
```

## parses: errors

```
error[9,14]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:9)
```
