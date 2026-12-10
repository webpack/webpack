## tokenizes: tokens

```
comment[0,19|2,19|0,2]#! return[20,26] num[27,28] ;[28,29] end=29
```

## parses: tree

```
undefined
```

## parses: errors

```
error[20,26]:illegal-return
```

## prints {"mode":"beautify"}: code

```
throws: 'return' outside of function (2:0)
```
