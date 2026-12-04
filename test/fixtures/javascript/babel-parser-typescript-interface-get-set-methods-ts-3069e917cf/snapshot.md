## tokenizes: tokens

```
name[0,9] name[10,13] {[14,15] name[18,21] ([21,22] )[22,23] :[23,24] name[25,31] ;[31,32] name[35,38] ([38,39] )[39,40] :[40,41] name[42,48] ;[48,49] }[50,51] end=52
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
