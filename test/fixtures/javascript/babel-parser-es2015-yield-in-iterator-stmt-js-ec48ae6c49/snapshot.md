## tokenizes: tokens

```
function[0,8] *[8,9] name[10,11] ([11,12] )[12,13] {[14,15] for[18,21] ([22,23] name[23,28] string[29,31|30,30]="" in[32,34] {[35,36] }[36,37] ;[37,38] ;[39,40] )[41,42] ;[43,44] }[45,46] end=47
```

## parses: tree

```
undefined
```

## parses: errors

```
error[23,28]:invalid-lhs
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Assigning to rvalue (2:7)
```
