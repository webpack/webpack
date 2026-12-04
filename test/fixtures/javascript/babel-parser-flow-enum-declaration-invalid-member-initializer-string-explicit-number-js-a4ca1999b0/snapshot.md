## tokenizes: tokens

```
name[0,4] name[5,6] name[7,9] name[10,16] {[17,18] name[21,22] =[23,24] string[25,29|26,28]="hi" ,[29,30] }[31,32] end=33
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
