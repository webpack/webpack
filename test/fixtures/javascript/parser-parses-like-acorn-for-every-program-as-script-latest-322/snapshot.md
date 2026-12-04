## tokenizes: tokens

```
class[0,5] name[6,7] extends[8,15] name[16,17] {[18,19] name[20,31] ([31,32] )[32,33] {[34,35] function[36,44] name[45,46] ([46,47] )[47,48] {[49,50] super[51,56] ([56,57] )[57,58] }[59,60] }[61,62] }[63,64] end=64
```

## parses: tree

```
undefined
```

## parses: errors

```
error[51,56]:unexpected-super
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: 'super' keyword outside a method (1:51)
```
