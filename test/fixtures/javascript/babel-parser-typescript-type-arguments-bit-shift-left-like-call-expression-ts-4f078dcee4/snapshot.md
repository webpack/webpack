## tokenizes: tokens

```
name[0,1] <</>>/>>>[1,3] name[3,4] </>/<=/>=[4,5] ([5,6] name[6,7] :[7,8] name[9,10] )[10,11] =>[12,14] void[15,19] </>/<=/>=[19,20] ([20,21] )[21,22] ;[22,23] end=24
```

## parses: tree

```
undefined
```

## parses: errors

```
error[7,8]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:7)
```
