## tokenizes: tokens

```
num[0,1] +/-[2,3] name[4,9] ([9,10] )[10,11] =>[12,14] num[15,16] end=16
```

## parses: tree

```
undefined
```

## parses: errors

```
error[12,14]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:12)
```
