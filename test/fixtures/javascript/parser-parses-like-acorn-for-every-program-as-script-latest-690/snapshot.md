## tokenizes: tokens

```
name[0,1] =[2,3] privateId[4,6|5,6]="a" in[7,9] name[10,11] ;[11,12] end=12
```

## parses: tree

```
undefined
```

## parses: errors

```
error[4,6]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:4)
```
