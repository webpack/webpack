## tokenizes: tokens

```
return[0,6] ;[6,7] name[8,11] name[12,17] =[18,19] num[20,21] ;[21,22] end=22
```

## parses: tree

```
undefined
```

## parses: errors

```
error[0,6]:illegal-return
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: 'return' outside of function (1:0)
```
