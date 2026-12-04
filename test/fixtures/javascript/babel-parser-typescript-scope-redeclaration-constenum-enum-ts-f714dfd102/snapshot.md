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
warning[6,10]:unexpected-reserved-word warning[6,10]:strict-eval-arguments-binding error[11,12]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'enum' is reserved (1:6)
```
