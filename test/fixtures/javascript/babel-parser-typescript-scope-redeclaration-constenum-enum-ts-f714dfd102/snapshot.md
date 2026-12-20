## tokenizes: tokens

```
const[0,5] name[6,10] name[11,12] {[13,14] }[14,15] name[16,20] name[21,22] {[23,24] }[24,25] end=25
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[6,10]:unexpected-reserved-word warning[6,10]:strict-eval-arguments-binding error[10,10]:declaration-missing-initializer
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'enum' is reserved (1:6)
```
