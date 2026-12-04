## tokenizes: tokens

```
name[0,9] name[10,11] {[12,13] import[16,22] string[23,28|24,27]="foo" ;[28,29] import[32,38] {[39,40] name[41,42] }[43,44] name[45,49] string[50,55|51,54]="foo" ;[55,56] import[59,65] *[66,67] name[68,70] name[71,73] name[74,78] string[79,84|80,83]="foo" ;[84,85] import[88,94] name[95,96] =[97,98] name[99,106] ([106,107] string[107,112|108,111]="foo" )[112,113] ;[113,114] import[117,123] name[124,128] =[129,130] name[131,138] ([138,139] string[139,144|140,143]="foo" )[144,145] ;[145,146] }[147,148] end=149
```

## parses: tree

```
undefined
```

## parses: errors

```
error[10,11]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:10)
```
