## tokenizes: tokens

```
name[0,4] name[5,6] =[7,8] ([9,10] this[10,14] ,[14,15] name[16,22] )[22,23] =>[24,26] void[27,31] ;[31,32] name[34,41] class[42,47] name[48,49] {[50,51] name[54,56] ([56,57] this[57,61] ,[61,62] name[63,69] )[69,70] :[70,71] void[72,76] ;[76,77] }[78,79] end=80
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
