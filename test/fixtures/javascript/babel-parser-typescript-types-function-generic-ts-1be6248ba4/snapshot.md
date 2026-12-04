## tokenizes: tokens

```
name[0,3] name[4,5] :[5,6] </>/<=/>=[7,8] name[8,9] </>/<=/>=[9,10] ([10,11] name[11,12] :[12,13] name[14,15] )[15,16] =>[17,19] name[20,21] ;[21,22] end=23
```

## parses: tree

```
undefined
```

## parses: errors

```
error[5,6]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:5)
```
