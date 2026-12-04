## tokenizes: tokens

```
name[0,1] |[2,3] </>/<=/>=[3,4] ^[5,6] ^[6,7] num[7,9] ;[9,10] end=11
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
