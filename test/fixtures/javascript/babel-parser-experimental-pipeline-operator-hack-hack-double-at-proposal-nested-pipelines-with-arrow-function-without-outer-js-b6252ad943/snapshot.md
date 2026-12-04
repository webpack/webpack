## tokenizes: tokens

```
name[0,1] |[2,3] </>/<=/>=[3,4] ([5,6] name[6,7] =>[8,10] name[11,12] |[13,14] </>/<=/>=[14,15] error[16,16]:invalid-or-unexpected-token end=16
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
