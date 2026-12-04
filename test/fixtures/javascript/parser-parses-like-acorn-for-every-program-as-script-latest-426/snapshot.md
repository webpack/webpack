## tokenizes: tokens

```
name[0,1] =[2,3] name[4,14]="async" ([15,16] )[16,17] =>[18,20] num[21,22] ;[22,23] end=23
```

## parses: tree

```
undefined
```

## parses: errors

```
error[18,20]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:18)
```
