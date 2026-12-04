## tokenizes: tokens

```
name[0,1] |[2,3] </>/<=/>=[3,4] ([5,6] name[6,7] =>[8,10] error[12,12]:invalid-or-unexpected-token end=12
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
