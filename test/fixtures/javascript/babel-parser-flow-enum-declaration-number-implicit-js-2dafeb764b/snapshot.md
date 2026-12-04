## tokenizes: tokens

```
name[0,4] name[5,6] {[7,8] name[11,12] =[13,14] num[15,16] ,[16,17] name[20,21] =[22,23] num[24,25] ,[25,26] }[27,28] end=29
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
