## tokenizes: tokens

```
{[0,1] name[4,9] void[10,14] =[15,16] name[17,18] ([18,19] )[19,20] ;[20,21] }[22,23] name[24,29] ([30,31] void[31,35] )[35,36] =>[37,39] {[40,41] name[44,49] name[50,55] void[56,60] =[61,62] name[63,64] ([64,65] )[65,66] ;[66,67] }[68,69] end=70
```

## parses: tree

```
undefined
```

## parses: errors

```
error[10,14]:unexpected-keyword
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected keyword 'void' (2:8)
```
