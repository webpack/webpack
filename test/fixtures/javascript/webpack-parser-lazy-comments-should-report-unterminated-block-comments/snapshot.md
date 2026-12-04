## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] num[10,11] ;[11,12] error[13,15]:unterminated-comment end=13
```

## parses: tree

```
undefined
```

## parses: errors

```
error[13,13]:unterminated-comment
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unterminated comment (1:13)
```
