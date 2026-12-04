## tokenizes: tokens

```
for[0,3] ([3,4] ([4,5] num[5,6] +/-[7,8] num[9,10] )[10,11] in[12,14] name[15,19] )[19,20] name[21,28] ([28,29] name[29,30] )[30,31] ;[31,32] end=32
```

## parses: tree

```
undefined
```

## parses: errors

```
error[5,6]:invalid-lhs
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Assigning to rvalue (1:5)
```
