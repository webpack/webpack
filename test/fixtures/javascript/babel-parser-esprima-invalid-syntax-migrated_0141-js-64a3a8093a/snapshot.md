## tokenizes: tokens

```
if[0,2] ([2,3] true[3,7] )[7,8] name[9,12] name[13,14] =[15,16] num[17,18] ;[18,19] end=20
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[9,12]:unexpected-reserved-word error[13,14]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'let' is reserved (1:9)
```
