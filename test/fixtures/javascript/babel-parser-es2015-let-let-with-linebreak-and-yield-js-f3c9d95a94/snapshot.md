## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] name[17,20] name[23,28] num[29,30] ;[30,31] }[32,33] end=34
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[23,28]:unexpected-reserved-word warning[23,28]:strict-eval-arguments-binding error[29,30]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'yield' is reserved (3:2)
```
