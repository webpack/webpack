## tokenizes: tokens

```
name[0,1] |[2,3] </>/<=/>=[3,4] name[5,10] +/-[11,12] error[13,13]:invalid-or-unexpected-token end=13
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
