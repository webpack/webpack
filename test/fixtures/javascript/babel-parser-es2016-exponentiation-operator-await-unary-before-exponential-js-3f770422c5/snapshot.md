## tokenizes: tokens

```
name[0,5] ([6,7] )[7,8] =>[9,11] name[12,17] +/-[18,19] num[19,20] **[21,23] num[24,25] ;[25,26] end=27
```

## parses: tree

```
undefined
```

## parses: errors

```
error[21,23]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:21)
```
