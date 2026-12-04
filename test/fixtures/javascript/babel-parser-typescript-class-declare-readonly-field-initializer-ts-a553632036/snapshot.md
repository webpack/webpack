## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,19] name[20,28] name[29,32] =[33,34] string[35,41|36,40]="test" ;[41,42] name[45,52] name[53,61] name[62,65] =[66,67] num[68,69] ;[69,70] name[73,80] name[81,89] name[90,93] =[94,95] name[96,97] .[97,98] name[98,99] ;[99,100] }[101,102] end=103
```

## parses: tree

```
undefined
```

## parses: errors

```
error[20,28]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (2:10)
```
