## tokenizes: tokens

```
%[0,1] name[1,15] ([15,16] string[16,20|17,19]="42" ,[20,21] num[22,24] )[24,25] ;[25,26] end=27
```

## parses: tree

```
undefined
```

## parses: errors

```
error[0,1]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:0)
```
