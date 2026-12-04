## tokenizes: tokens

```
name[0,1] =>[2,4] name[5,6] |[7,8] </>/<=/>=[8,9] function[10,18] ([19,20] name[20,21] )[21,22] {[23,24] return[25,31] name[32,33] |[34,35] </>/<=/>=[35,36] name[37,38] }[39,40] end=41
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
