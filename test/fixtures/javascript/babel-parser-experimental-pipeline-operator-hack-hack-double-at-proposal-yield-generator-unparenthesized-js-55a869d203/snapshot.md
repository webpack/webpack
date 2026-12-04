## tokenizes: tokens

```
function[0,8] *[9,10] name[11,12] ([13,14] name[14,15] )[15,16] {[17,18] return[21,27] name[28,29] |[30,31] </>/<=/>=[31,32] name[33,38] error[39,39]:invalid-or-unexpected-token end=39
```

## parses: tree

```
undefined
```

## parses: errors

```
error[31,32]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (2:12)
```
