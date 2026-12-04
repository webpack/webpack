## tokenizes: tokens

```
name[0,4] name[5,6] {[7,8] name[11,12] ,[12,13] name[16,17] ,[17,18] name[21,22] =[23,24] num[25,26] ,[26,27] }[28,29] end=30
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
