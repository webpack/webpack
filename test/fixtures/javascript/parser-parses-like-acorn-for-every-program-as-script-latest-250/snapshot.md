## tokenizes: tokens

```
if[0,2] ([3,4] name[4,5] )[5,6] name[7,10] name[11,12] =[13,14] num[15,16] ;[16,17] end=17
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[7,10]:unexpected-reserved-word error[11,12]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'let' is reserved (1:7)
```
