## tokenizes: tokens

```
{[0,1] var[4,7] [[8,9] ...[10,13] void[13,17] ][18,19] =[20,21] [[22,23] ][23,24] ;[24,25] }[26,27] {[28,29] for[32,35] ([36,37] var[37,40] [[41,42] ...[42,45] void[45,49] ][49,50] name[51,53] [[54,55] [[55,56] ][56,57] ][57,58] )[58,59] ;[59,60] }[61,62] end=63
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
