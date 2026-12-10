## tokenizes: tokens

```
name[0,1] |[2,3] </>/<=/>=[3,4] ([5,6] error[7,7]:invalid-or-unexpected-token end=7
```

## parses: tree

```
undefined
```

## parses: errors

```
error[3,4]:unexpected-token
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (1:3)
```
