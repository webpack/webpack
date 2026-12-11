## tokenizes: tokens

```
comment[0,7|2,5|0,2]/* name[7,13] comment[13,20|15,18|13,15]/* name[20,21] comment[21,28|23,26|21,23]/* {[28,29] comment[29,36|31,34|29,31]/* }[36,37] end=38
```

## parses: tree

```
undefined
```

## parses: errors

```
error[20,21]:unexpected-token
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (1:20)
```
