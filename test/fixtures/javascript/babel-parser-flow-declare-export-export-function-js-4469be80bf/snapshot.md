## tokenizes: tokens

```
name[0,7] name[8,14] string[15,20|16,19]="foo" {[21,22] name[23,30] export[31,37] function[38,46] name[47,50] ([50,51] name[51,53] :[53,54] name[55,61] )[61,62] :[62,63] name[64,70] ;[70,71] }[72,73] end=74
```

## parses: tree

```
undefined
```

## parses: errors

```
error[8,14]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:8)
```
