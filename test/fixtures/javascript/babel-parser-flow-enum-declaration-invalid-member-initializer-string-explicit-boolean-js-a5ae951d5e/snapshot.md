## tokenizes: tokens

```
name[0,4] name[5,6] name[7,9] name[10,17] {[18,19] name[22,23] =[24,25] string[26,30|27,29]="hi" ,[30,31] }[32,33] end=34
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
