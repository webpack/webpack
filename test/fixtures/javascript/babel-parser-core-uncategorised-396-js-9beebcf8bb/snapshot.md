## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] ...[11,14] name[14,18] ,[18,19] name[20,21] )[21,22] {[23,24] }[25,26] end=26
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[18,19]:rest-trailing-comma error[18,19]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Comma is not permitted after the rest element (1:18)
```
