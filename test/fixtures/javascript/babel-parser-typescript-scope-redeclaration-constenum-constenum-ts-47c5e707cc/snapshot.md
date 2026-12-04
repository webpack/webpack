## tokenizes: tokens

```
const[0,5] name[6,10] name[11,14] {[15,16] }[16,17] const[18,23] name[24,28] name[29,32] {[33,34] }[34,35] end=35
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[6,10]:unexpected-reserved-word warning[6,10]:strict-eval-arguments-binding error[11,14]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'enum' is reserved (1:6)
```
