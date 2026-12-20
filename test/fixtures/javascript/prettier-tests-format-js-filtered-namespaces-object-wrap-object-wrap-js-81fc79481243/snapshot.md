## tokenizes: tokens

```
import[0,6] {[7,8] name[8,11] }[11,12] name[13,15] name[16,18] name[19,23] string[24,29|25,28]="foo" import[30,36] {[37,38] name[39,42] }[42,43] name[44,46] name[47,49] name[50,54] string[55,60|56,59]="foo" end=61
```

## parses: tree

```
undefined
```

## parses: errors

```
error[13,15]:unexpected-token
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (1:13)
```
