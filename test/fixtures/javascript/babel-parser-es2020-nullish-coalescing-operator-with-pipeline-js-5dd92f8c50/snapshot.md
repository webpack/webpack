## tokenizes: tokens

```
name[0,1] |[2,3] </>/<=/>=[3,4] name[5,6] ??[7,9] name[10,11] ;[11,12] end=13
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
