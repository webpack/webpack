## tokenizes: tokens

```
if[0,2] ([3,4] name[4,8] )[8,9] name[10,13] %[14,15] %[15,16] name[16,19] %[19,20] %[20,21] =[22,23] %[24,25] %[25,26] name[26,29] %[29,30] %[30,31] ;[31,32] end=33
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[10,13]:unexpected-reserved-word error[15,16]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'let' is reserved (1:10)
```
