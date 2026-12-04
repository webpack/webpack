## tokenizes: tokens

```
for[0,3] ([4,5] name[5,8] name[9,10] =[11,12] num[13,15] name[16,18] name[19,23] )[23,24] name[25,32] ([32,33] name[33,34] )[34,35] ;[35,36] end=36
```

## parses: tree

```
undefined
```

## parses: errors

```
error[5,8]:for-in-of-loop-initializer
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: for-of loop variable declaration may not have an initializer (1:5)
```
