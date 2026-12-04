## tokenizes: tokens

```
name[0,5] ([6,7] name[7,8] =[9,10] function[11,19] name[20,25] ([25,26] )[26,27] {[28,29] }[29,30] ,[30,31] name[32,37] )[37,38] =>[39,41] {[42,43] }[43,44] ;[44,45] name[46,51] ([52,53] name[53,54] =[55,56] function[57,65] name[66,71] ([71,72] )[72,73] {[74,75] }[75,76] ,[76,77] name[78,79] =[80,81] name[82,87] )[87,88] =>[89,91] {[92,93] }[93,94] ;[94,95] name[96,101] ([102,103] name[103,104] =[105,106] function[107,115] name[116,121] ([121,122] )[122,123] {[124,125] }[125,126] ,[126,127] {[128,129] name[130,135] }[136,137] )[137,138] =>[139,141] {[142,143] }[143,144] ;[144,145] end=146
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[20,25]:await-not-in-async-context warning[20,25]:unexpected-reserved-word warning[20,25]:strict-eval-arguments-binding error[37,38]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Cannot use keyword 'await' outside an async function (1:20)
```
