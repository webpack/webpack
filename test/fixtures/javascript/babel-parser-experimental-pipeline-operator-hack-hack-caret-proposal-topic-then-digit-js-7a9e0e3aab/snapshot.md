## tokenizes: tokens

```
name[0,1] |[2,3] </>/<=/>=[3,4] ^[5,6] num[6,8] ;[8,9] end=10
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
