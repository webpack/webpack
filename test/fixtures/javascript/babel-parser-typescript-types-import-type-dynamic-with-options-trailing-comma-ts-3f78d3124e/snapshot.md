## tokenizes: tokens

```
name[0,3] name[4,5] :[5,6] typeof[7,13] import[14,20] ([20,21] string[21,26|22,25]="./x" ,[26,27] {[28,29] with[30,34] :[34,35] {[36,37] name[38,42] :[42,43] string[44,50|45,49]="json" ,[50,51] }[52,53] }[53,54] )[54,55] ;[55,56] end=57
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
