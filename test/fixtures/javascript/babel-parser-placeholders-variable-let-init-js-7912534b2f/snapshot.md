## tokenizes: tokens

```
name[0,3] %[4,5] %[5,6] name[6,9] %[9,10] %[10,11] =[12,13] %[14,15] %[15,16] name[16,19] %[19,20] %[20,21] ;[21,22] end=23
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[0,3]:unexpected-reserved-word error[5,6]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'let' is reserved (1:0)
```
