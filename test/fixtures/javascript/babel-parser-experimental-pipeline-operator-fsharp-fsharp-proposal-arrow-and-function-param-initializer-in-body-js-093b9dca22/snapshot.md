## tokenizes: tokens

```
name[0,1] =>[2,4] name[5,6] |[7,8] </>/<=/>=[8,9] name[10,11] =>[12,14] function[15,23] ([23,24] name[24,25] =[26,27] name[28,29] |[30,31] </>/<=/>=[31,32] name[33,34] )[34,35] {[36,37] }[37,38] end=39
```

## parses: tree

```
undefined
```

## parses: errors

```
error[8,9]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:8)
```
