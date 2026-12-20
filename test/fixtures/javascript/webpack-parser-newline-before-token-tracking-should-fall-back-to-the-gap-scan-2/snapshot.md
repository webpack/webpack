## tokenizes: tokens

```
name[0,1] comment[2,9|4,7|2,4]/* name[10,11] ;[11,12] end=12
```

## parses: tree

```
undefined
```

## parses: errors

```
error[10,11]:unexpected-token
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (1:10)
```
