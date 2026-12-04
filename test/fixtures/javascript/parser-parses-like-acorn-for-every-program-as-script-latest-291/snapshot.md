## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] privateId[10,12|11,12]="a" ;[12,13] name[14,15] ([15,16] )[16,17] {[18,19] privateId[20,22|21,22]="a" in[23,25] this[26,30] ;[30,31] privateId[32,34|33,34]="a" in[35,37] privateId[38,40|39,40]="a" in[41,43] this[44,48] ;[48,49] num[50,51] +/-[52,53] privateId[54,56|55,56]="a" in[57,59] this[60,64] }[65,66] }[67,68] end=68
```

## parses: tree

```
undefined
```

## parses: errors

```
error[38,40]:private-in-expected-in
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Private identifier can only be left side of binary expression (1:38)
```
