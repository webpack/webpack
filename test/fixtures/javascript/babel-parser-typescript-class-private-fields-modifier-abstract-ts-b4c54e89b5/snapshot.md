## tokenizes: tokens

```
name[0,8] class[9,14] name[15,16] {[17,18] name[21,29] privateId[30,32|31,32]="a" ;[32,33] }[34,35] end=36
```

## parses: tree

```
undefined
```

## parses: errors

```
error[9,14]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:9)
```
