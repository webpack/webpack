## tokenizes: tokens

```
name[0,9] name[10,13] {[14,15] name[18,25] name[26,27] ([27,28] )[28,29] ;[29,30] name[33,39] name[40,41] ([41,42] )[42,43] ;[43,44] name[47,56] name[57,58] ([58,59] )[59,60] ;[60,61] name[64,70] name[71,72] ([72,73] )[73,74] ;[74,75] name[78,85] name[86,87] ([87,88] )[88,89] ;[89,90] name[93,101] name[102,103] ([103,104] )[104,105] ;[105,106] name[109,117] name[118,119] ([119,120] )[120,121] ;[121,122] }[123,124] end=125
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[0,9]:unexpected-reserved-word error[10,13]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'interface' is reserved (1:0)
```
