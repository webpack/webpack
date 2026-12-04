## tokenizes: tokens

```
name[0,4] name[5,6] {[7,8] name[11,12] comment[12,19|14,17|12,14]/* ,[19,20] comment[21,28|23,26|21,23]/* }[29,30] end=31
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[0,4]:unexpected-reserved-word error[5,6]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'enum' is reserved (1:0)
```
