## tokenizes: tokens

```
function[0,8] *[9,10] name[10,13] ([13,14] )[14,15] {[16,17] name[20,25] %[26,27] name[27,41] ([41,42] string[42,46|43,45]="42" ,[46,47] num[48,50] )[50,51] }[52,53] end=54
```

## parses: tree

```
undefined
```

## parses: errors

```
error[26,27]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (2:8)
```
