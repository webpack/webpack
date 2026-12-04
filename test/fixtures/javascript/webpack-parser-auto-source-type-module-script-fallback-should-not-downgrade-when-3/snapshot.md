## tokenizes: tokens

```
name[0,5] name[6,13] .[13,14] name[14,21] ([21,22] )[22,23] ;[23,24] return[25,31] ;[31,32] end=32
```

## parses: tree

```
undefined
```

## parses: errors

```
error[25,31]:illegal-return
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: 'return' outside of function (2:0)
```
