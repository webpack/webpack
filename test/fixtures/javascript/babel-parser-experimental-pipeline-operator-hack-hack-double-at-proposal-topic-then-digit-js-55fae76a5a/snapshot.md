## tokenizes: tokens

```
name[0,1] |[2,3] </>/<=/>=[3,4] error[5,5]:invalid-or-unexpected-token end=5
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
