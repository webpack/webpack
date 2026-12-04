## tokenizes: tokens

```
class[0,5] name[6,9] {[10,11] privateId[14,16|15,16]="a" ;[16,17] name[20,26] ([26,27] )[27,28] {[29,30] num[35,36] +/-[37,38] privateId[39,41|40,41]="a" in[42,44] name[45,46] }[49,50] }[51,52] end=53
```

## parses: tree

```
undefined
```

## parses: errors

```
error[39,41]:private-in-expected-in
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Private identifier can only be left side of binary expression (4:8)
```
