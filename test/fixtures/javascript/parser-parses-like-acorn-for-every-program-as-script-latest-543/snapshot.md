## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] ...[11,14] name[14,15] ,[15,16] name[17,18] )[18,19] {[20,21] }[21,22] end=22
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[15,16]:rest-trailing-comma error[15,16]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Comma is not permitted after the rest element (1:15)
```
