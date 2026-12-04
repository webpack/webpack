## tokenizes: tokens

```
function[0,8] name[9,12] ([13,14] name[20,25] ,[25,26] ...[31,34] name[34,40] ,[40,41] name[46,51] ,[51,52] )[53,54] {[55,56] }[57,58] ;[58,59] end=60
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[40,41]:rest-trailing-comma error[40,41]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Comma is not permitted after the rest element (3:13)
```
