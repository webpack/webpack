## tokenizes: tokens

```
num[0,1] |[2,3] </>/<=/>=[3,4] name[5,6] ([6,7] ^[7,8] ^[8,9] )[9,10] |[11,12] </>/<=/>=[12,13] name[14,15] ([15,16] ^[16,17] ^[17,18] )[18,19] ;[19,20] end=21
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
