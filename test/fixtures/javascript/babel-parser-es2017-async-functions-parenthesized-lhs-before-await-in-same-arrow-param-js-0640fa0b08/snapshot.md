## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] )[17,18] {[19,20] ([21,22] [[22,23] ([23,24] name[24,25] )[25,26] ][26,27] =[28,29] name[30,35] num[36,37] )[37,38] =>[39,41] {[42,43] }[43,44] }[45,46] end=47
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[23,24]:invalid-parenthesized-assignment error[30,35]:await-expression-formal-parameter
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Parenthesized pattern (1:23)
```
