## tokenizes: tokens

```
name[0,5] |[6,7] </>/<=/>=[7,8] num[9,10] +/-[11,12] error[14,14]:invalid-or-unexpected-token end=14
```

## parses: tree

```
undefined
```

## parses: errors

```
error[7,8]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:7)
```
