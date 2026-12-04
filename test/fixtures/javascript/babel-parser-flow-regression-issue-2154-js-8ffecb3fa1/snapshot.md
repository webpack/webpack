## tokenizes: tokens

```
!/~[0,1] ([1,2] )[2,3] =>[3,5] num[5,6] end=7
```

## parses: tree

```
undefined
```

## parses: errors

```
error[2,3]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:2)
```
