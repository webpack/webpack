## tokenizes: tokens

```
name[0,8] _=[8,10] name[10,15] |[16,17] </>/<=/>=[17,18] error[19,19]:invalid-or-unexpected-token end=19
```

## parses: tree

```
undefined
```

## parses: errors

```
error[17,18]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:17)
```
