## tokenizes: tokens

```
name[0,1] </>/<=/>=[1,2] name[2,3] </>/<=/>=[3,4] ??[5,7] name[8,9] ;[9,10] end=10
```

## parses: tree

```
undefined
```

## parses: errors

```
error[5,7]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:5)
```
