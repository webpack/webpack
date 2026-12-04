## tokenizes: tokens

```
for[0,3] ([4,5] var[5,8] [[9,10] name[10,11] ][11,12] =[13,14] num[15,16] name[17,19] name[20,21] )[21,22] {[23,24] }[24,25] end=25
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
