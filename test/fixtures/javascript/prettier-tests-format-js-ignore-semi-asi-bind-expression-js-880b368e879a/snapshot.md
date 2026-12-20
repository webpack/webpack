## tokenizes: tokens

```
name[0,3] ;[3,4] comment[5,23|7,23|5,7]// :[24,25] :[25,26] name[26,29] .[29,30] name[30,34] ;[34,35] end=36
```

## parses: tree

```
undefined
```

## parses: errors

```
error[24,25]:unexpected-token
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (3:0)
```
