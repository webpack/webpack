## tokenizes: tokens

```
name[0,4] name[5,6] {[7,8] string[13,18|14,17]="foo" ,[18,19] string[24,29|25,28]="bar" =[30,31] num[32,33] }[34,35] end=36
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
