## tokenizes: tokens

```
name[0,1] |[2,3] </>/<=/>=[3,4] name[5,6] +/-[7,8] name[9,10] =>[11,13] name[14,15] end=16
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
