## tokenizes: tokens

```
comment[0,7|2,5|0,2]/* name[7,12] comment[12,19|14,17|12,14]/* do[19,21] comment[21,28|23,26|21,23]/* {[28,29] comment[29,36|31,34|29,31]/* }[36,37] comment[37,44|39,42|37,39]/* end=45
```

## parses: tree

```
undefined
```

## parses: errors

```
error[19,21]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:19)
```
