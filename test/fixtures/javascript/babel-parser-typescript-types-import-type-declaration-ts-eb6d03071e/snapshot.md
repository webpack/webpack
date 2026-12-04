## tokenizes: tokens

```
import[0,6] name[7,11] name[12,13] name[14,18] string[19,26|20,25]="./mod" ;[26,27] import[28,34] name[35,39] {[40,41] name[42,43] ,[43,44] name[45,46] }[47,48] name[49,53] string[54,61|55,60]="./mod" ;[61,62] import[63,69] name[70,74] *[75,76] name[77,79] name[80,85] name[86,90] string[91,98|92,97]="./mod" ;[98,99] end=100
```

## parses: tree

```
undefined
```

## parses: errors

```
error[12,13]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:12)
```
