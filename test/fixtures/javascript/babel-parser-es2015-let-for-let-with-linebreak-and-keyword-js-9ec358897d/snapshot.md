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
error[9,11]:unexpected-keyword
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected keyword 'if' (2:0)
```
