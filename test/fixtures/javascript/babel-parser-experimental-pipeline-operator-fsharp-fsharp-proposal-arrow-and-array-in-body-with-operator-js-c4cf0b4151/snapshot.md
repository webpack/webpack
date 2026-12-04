## tokenizes: tokens

```
name[0,1] =>[2,4] name[5,6] |[7,8] </>/<=/>=[8,9] [[10,11] name[11,12] =>[13,15] name[16,17] +/-[18,19] num[20,21] |[22,23] </>/<=/>=[23,24] name[25,26] =>[27,29] name[30,31] *[32,33] num[34,35] ][35,36] end=37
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
