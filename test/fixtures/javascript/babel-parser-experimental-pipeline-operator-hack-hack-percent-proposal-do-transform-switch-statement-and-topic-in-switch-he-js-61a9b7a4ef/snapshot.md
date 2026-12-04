## tokenizes: tokens

```
name[0,5] |[6,7] </>/<=/>=[7,8] do[9,11] {[12,13] switch[16,22] ([23,24] %[24,25] )[25,26] {[27,28] case[33,37] num[38,39] :[39,40] num[41,43] ;[43,44] case[49,53] num[54,55] :[55,56] num[57,59] ;[59,60] default[65,72] :[72,73] num[74,76] ;[76,77] }[80,81] }[82,83] end=84
```

## parses: tree

```
undefined
```

## parses: errors

```
error[7,8]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:7)
```
