## tokenizes: tokens

```
([0,1] function[1,9] ([9,10] )[10,11] {[12,13] name[14,19] num[20,21] ;[21,22] }[23,24] )[24,25] end=26
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[14,19]:unexpected-reserved-word error[20,21]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'yield' is reserved (1:14)
```
