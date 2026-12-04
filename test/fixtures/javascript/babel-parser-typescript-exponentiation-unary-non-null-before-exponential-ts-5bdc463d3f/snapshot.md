## tokenizes: tokens

```
([0,1] name[1,2] )[2,3] =>[4,6] +/-[7,8] name[8,9] !/~[9,10] **[11,13] num[14,15] ;[15,16] end=17
```

## parses: tree

```
undefined
```

## parses: errors

```
error[9,10]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:9)
```
