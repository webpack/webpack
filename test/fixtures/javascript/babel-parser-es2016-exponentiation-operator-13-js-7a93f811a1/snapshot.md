## tokenizes: tokens

```
num[0,1] %[2,3] *[3,4] num[5,6] ;[6,7] end=8
```

## parses: tree

```
undefined
```

## parses: errors

```
error[3,4]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:3)
```
