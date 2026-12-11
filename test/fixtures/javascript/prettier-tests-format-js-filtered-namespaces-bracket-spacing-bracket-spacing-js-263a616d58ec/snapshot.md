## tokenizes: tokens

```
import[0,6] {[7,8] name[8,11] }[11,12] name[13,15] name[16,18] name[19,23] string[24,29|25,28]="foo" end=30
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
