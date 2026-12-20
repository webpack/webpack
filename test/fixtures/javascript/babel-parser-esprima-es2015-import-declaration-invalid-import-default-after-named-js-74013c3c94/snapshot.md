## tokenizes: tokens

```
import[0,6] {[7,8] name[8,11] }[11,12] ,[12,13] name[14,17] name[18,22] string[23,28|24,27]="foo" end=29
```

## parses: tree

```
undefined
```

## parses: errors

```
error[12,13]:unexpected-token
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (1:12)
```
