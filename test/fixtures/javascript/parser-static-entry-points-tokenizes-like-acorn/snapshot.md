## tokenizes: tokens

```
name[0,3] name[4,5] =[6,7] regexp[8,13|9,11|12,13]=/re/g +/-[14,15] `[16,17] template[17,18] ${[18,20] name[20,21] }[21,22] template[22,22] `[22,23] num[24,26]=0.5 num[27,30]=1 string[31,34|32,33]="a" comment[35,39|37,39|35,37]// name[40,41] end=41
```

## parses: tree

```
undefined
```

## parses: errors

```
error[24,26]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:24)
```
