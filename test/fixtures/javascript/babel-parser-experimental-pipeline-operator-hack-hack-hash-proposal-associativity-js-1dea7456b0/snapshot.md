## tokenizes: tokens

```
num[0,1] |[2,3] </>/<=/>=[3,4] name[5,6] ([6,7] error[8,8]:invalid-or-unexpected-token end=8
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
