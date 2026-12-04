## tokenizes: tokens

```
name[0,5] num[6,7] ;[7,8] function[10,18] name[19,21] ([21,22] )[22,23] {[24,25] name[28,33] num[34,35] ;[35,36] }[37,38] end=39
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[0,5]:unexpected-reserved-word error[6,7]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'yield' is reserved (1:0)
```
