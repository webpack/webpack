## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] )[17,18] {[19,20] ([21,22] [[22,23] ([23,24] name[24,25] )[25,26] ][26,27] =[28,29] num[30,31] ,[31,32] name[33,34] =[35,36] name[37,42] num[43,44] )[44,45] =>[46,48] {[49,50] }[50,51] }[52,53] end=54
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[23,24]:invalid-parenthesized-assignment error[37,42]:await-expression-formal-parameter
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Parenthesized pattern (1:23)
```
