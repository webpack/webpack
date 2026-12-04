## tokenizes: tokens

```
name[0,4] name[5,6] =[7,8] {[9,10] name[13,16] ([16,17] [[17,18] ][18,19] ?[19,20] )[20,21] :[21,22] void[23,27] ;[27,28] name[31,34] ([34,35] {[35,36] }[36,37] ,[37,38] [[39,40] ][40,41] ?[41,42] )[42,43] :[43,44] name[45,48] ;[48,49] name[52,55] ([55,56] name[56,57] :[57,58] name[59,65] ,[65,66] name[67,68] :[68,69] name[70,76] ,[76,77] [[78,79] ][79,80] ?[80,81] )[81,82] :[82,83] void[84,88] ;[88,89] }[90,91] ;[91,92] end=93
```

## parses: tree

```
undefined
```

## parses: errors

```
error[5,6]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:5)
```
