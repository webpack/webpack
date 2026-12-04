## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] privateId[10,12|11,12]="x" ;[12,13] name[14,15] ([15,16] name[16,17] )[17,18] {[18,19] return[20,26] name[27,28] in[29,31] privateId[32,34|33,34]="x" in[35,37] name[38,39] ;[39,40] }[41,42] }[43,44] end=44
```

## parses: tree

```
undefined
```

## parses: errors

```
error[32,34]:private-in-expected-in
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Private identifier can only be left side of binary expression (1:32)
```
