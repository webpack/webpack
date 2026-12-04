## tokenizes: tokens

```
for[0,3] ([4,5] ;[5,6] ;[6,7] )[7,8] name[11,20] name[21,22] {[23,24] }[24,25] end=26
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[11,20]:unexpected-reserved-word error[21,22]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'interface' is reserved (2:2)
```
