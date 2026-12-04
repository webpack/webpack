## tokenizes: tokens

```
name[0,4] name[5,6] {[7,8] name[11,12] =[13,14] true[15,19] ,[19,20] name[23,24] =[25,26] false[27,32] ,[32,33] }[34,35] end=36
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[0,4]:unexpected-reserved-word error[5,6]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'enum' is reserved (1:0)
```
