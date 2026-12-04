## tokenizes: tokens

```
class[0,5] name[6,7] extends[8,15] ([16,17] function[17,25] name[26,27] ([27,28] )[28,29] {[30,31] with[34,38] ([39,40] {[40,41] }[41,42] )[42,43] ;[43,44] return[47,53] name[54,55] ;[55,56] }[57,58] ([58,59] )[59,60] )[60,61] {[62,63] }[63,64] end=65
```

## parses: tree

```
undefined
```

## parses: errors

```
error[34,38]:strict-with
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: 'with' in strict mode (2:2)
```
