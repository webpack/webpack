## tokenizes: tokens

```
class[0,5] name[6,9] {[10,11] privateId[14,16|15,16]="a" ;[16,17] privateId[20,22|21,22]="b" ;[22,23] name[26,32] ([32,33] )[33,34] {[35,36] privateId[41,43|42,43]="a" in[44,46] privateId[47,49|48,49]="b" in[50,52] name[53,54] }[57,58] }[59,60] end=61
```

## parses: tree

```
undefined
```

## parses: errors

```
error[47,49]:private-in-expected-in
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Private identifier can only be left side of binary expression (5:10)
```
