## tokenizes: tokens

```
name[0,4] name[5,6] name[7,9] name[10,17] {[18,19] name[22,23] =[24,25] true[26,30] ,[30,31] name[34,35] =[36,37] false[38,43] ,[43,44] }[45,46] end=47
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
