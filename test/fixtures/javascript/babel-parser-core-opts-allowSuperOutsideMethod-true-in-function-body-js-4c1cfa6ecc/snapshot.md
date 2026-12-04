## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] super[17,22] ([22,23] )[23,24] ;[24,25] super[28,33] .[33,34] name[34,42] ;[42,43] }[44,45] end=46
```

## parses: tree

```
undefined
```

## parses: errors

```
error[17,22]:unexpected-super
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: 'super' keyword outside a method (2:2)
```
