## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] string[15,27|16,26]="use strict" ;[27,28] with[29,33] ([34,35] name[35,36] )[36,37] {[38,39] }[39,40] }[41,42] end=42
```

## parses: tree

```
undefined
```

## parses: errors

```
error[29,33]:strict-with
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: 'with' in strict mode (1:29)
```
