## tokenizes: tokens

```
name[0,5] |[6,7] </>/<=/>=[7,8] do[9,11] {[12,13] try[16,19] {[20,21] name[22,26] .[26,27] name[27,32] ([32,33] ^[33,34] ^[34,35] )[35,36] ;[36,37] }[38,39] catch[42,47] ([48,49] name[49,54] )[54,55] {[56,57] name[58,65] .[65,66] name[66,71] ([71,72] name[72,77] )[77,78] ;[78,79] }[80,81] finally[84,91] {[92,93] name[94,103] ([103,104] )[104,105] ;[105,106] }[107,108] }[109,110] end=111
```

## parses: tree

```
undefined
```

## parses: errors

```
error[7,8]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:7)
```
