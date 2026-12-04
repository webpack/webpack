## tokenizes: tokens

```
([0,1] {[1,2] *[3,4] [[4,5] name[5,10] name[11,15] ][15,16] ([16,17] )[17,18] {[19,20] }[20,21] }[22,23] )[23,24] end=25
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[5,10]:unexpected-reserved-word error[11,15]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'yield' is reserved (1:5)
```
