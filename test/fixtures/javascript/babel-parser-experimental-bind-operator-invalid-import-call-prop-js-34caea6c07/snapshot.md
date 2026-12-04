## tokenizes: tokens

```
:[0,1] :[1,2] import[2,8] ([8,9] string[9,14|10,13]="foo" )[14,15] .[15,16] name[16,19] ;[19,20] end=21
```

## parses: tree

```
undefined
```

## parses: errors

```
error[0,1]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:0)
```
