## tokenizes: tokens

```
name[0,4] name[5,6] name[7,9] name[10,16] {[17,18] name[21,22] =[23,24] string[25,28|26,27]="a" ,[28,29] name[32,33] =[34,35] string[36,39|37,38]="b" ,[39,40] }[41,42] end=43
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
