## tokenizes: tokens

```
for[0,3] ([4,5] name[5,8] if[9,11] ;[11,12] ;[12,13] )[13,14] ;[14,15] end=16
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[5,8]:unexpected-reserved-word error[9,11]:unexpected-token
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'let' is reserved (1:5)
```
