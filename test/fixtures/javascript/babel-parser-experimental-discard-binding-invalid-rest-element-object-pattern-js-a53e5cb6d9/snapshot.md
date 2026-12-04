## tokenizes: tokens

```
{[0,1] var[4,7] {[8,9] ...[10,13] void[13,17] }[18,19] =[20,21] {[22,23] }[23,24] ;[24,25] }[26,27] {[28,29] for[32,35] ([36,37] var[37,40] {[41,42] ...[43,46] void[46,50] }[51,52] name[53,55] [[56,57] {[57,58] }[58,59] ][59,60] )[60,61] ;[61,62] }[63,64] end=65
```

## parses: tree

```
undefined
```

## parses: errors

```
error[13,17]:unexpected-keyword
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected keyword 'void' (2:11)
```
