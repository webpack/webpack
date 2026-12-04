## tokenizes: tokens

```
name[0,3] name[4,5] :[5,6] typeof[7,13] import[14,20] ([20,21] string[21,26|22,25]="./x" ,[26,27] {[28,29] with[30,34] :[34,35] {[36,37] string[38,55|39,54]="resolution-mode" :[55,56] string[57,65|58,64]="import" }[66,67] }[67,68] )[68,69] ;[69,70] end=71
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
