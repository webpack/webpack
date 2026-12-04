## tokenizes: tokens

```
for[0,3] ([4,5] ([5,6] )[6,7] =>[8,10] name[11,12] in[13,15] name[16,17] ;[17,18] ;[18,19] )[19,20] ;[20,21] end=22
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
