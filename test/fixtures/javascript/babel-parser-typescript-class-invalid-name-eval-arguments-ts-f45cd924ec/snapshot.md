## tokenizes: tokens

```
class[0,5] name[6,10] {[11,12] }[12,13] ([14,15] class[15,20] name[21,30] {[31,32] }[32,33] )[33,34] ;[34,35] name[36,44] class[45,50] name[51,60] {[61,62] }[62,63] end=64
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[6,10]:strict-eval-arguments-binding warning[21,30]:strict-eval-arguments-binding error[45,50]:unexpected-token
```

## prints {"mode":"beautify"}: code

```
throws: Binding eval in strict mode (1:6)
```
