## tokenizes: tokens

```
for[0,3] ([4,5] name[5,8] name[9,10] =[11,12] num[13,14] in[15,17] name[18,19] )[19,20] {[20,21] }[21,22] end=23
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
throws: for-in loop variable declaration may not have an initializer (1:5)
```
