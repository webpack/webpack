## tokenizes: tokens

```
name[0,5] ?.[5,7] ([7,8] name[8,11] :[11,12] name[13,19] )[19,20] =>[21,23] {[24,25] }[25,26] end=27
```

## parses: tree

```
undefined
```

## parses: errors

```
error[11,12]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:11)
```
