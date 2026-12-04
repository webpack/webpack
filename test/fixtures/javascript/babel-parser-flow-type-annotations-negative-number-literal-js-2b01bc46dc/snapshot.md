## tokenizes: tokens

```
comment[0,16|2,14|0,2]/* name[18,22] name[23,38] =[39,40] |[43,44] +/-[45,46] num[46,47] |[50,51] num[52,53] |[56,57] num[58,59] ;[59,60] var[63,66] name[67,68] :[68,69] name[69,84] =[85,86] +/-[87,88] num[88,89] ;[89,90] name[91,98] .[98,99] name[99,102] ([102,103] string[103,108|104,107]="foo" )[108,109] ;[109,110] end=111
```

## parses: tree

```
undefined
```

## parses: errors

```
error[23,38]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (5:5)
```
