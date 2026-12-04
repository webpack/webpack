## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] name[13,14] )[14,15] :[15,16] %[17,18] name[19,25] {[26,27] return[30,36] typeof[37,43] name[44,45] ==/!=/===/!==[46,49] string[50,58|51,57]="string" ;[58,59] }[60,61] end=62
```

## parses: tree

```
undefined
```

## parses: errors

```
error[15,16]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:15)
```
