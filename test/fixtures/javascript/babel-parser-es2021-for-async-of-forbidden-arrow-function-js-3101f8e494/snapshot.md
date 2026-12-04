## tokenizes: tokens

```
for[0,3] ([4,5] name[5,10] name[11,13] =>[14,16] {[17,18] }[18,19] name[20,22] name[23,24] )[24,25] ;[25,26] end=27
```

## parses: tree

```
undefined
```

## parses: errors

```
error[5,10]:invalid-lhs
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Assigning to rvalue (1:5)
```
