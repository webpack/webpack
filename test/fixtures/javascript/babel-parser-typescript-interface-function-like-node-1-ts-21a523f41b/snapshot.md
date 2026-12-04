## tokenizes: tokens

```
name[0,9] name[10,13] {[14,15] </>/<=/>=[18,19] name[19,20] </>/<=/>=[20,21] ([21,22] name[22,23] :[23,24] name[25,31] )[31,32] :[32,33] name[34,40] ;[40,41] }[42,43] end=44
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[0,9]:unexpected-reserved-word error[10,13]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'interface' is reserved (1:0)
```
