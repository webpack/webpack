## tokenizes: tokens

```
name[0,1] |[2,3] </>/<=/>=[3,4] ([5,6] ^[6,7] ^[7,8] |[9,10] </>/<=/>=[10,11] name[12,13] ([13,14] )[14,15] )[15,16] end=17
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
