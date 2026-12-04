## tokenizes: tokens

```
name[0,4] name[5,6] {[7,8] name[11,12] =[13,14] string[15,18|16,17]="a" ,[18,19] name[22,23] =[24,25] string[26,29|27,28]="b" ,[29,30] }[31,32] end=33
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
