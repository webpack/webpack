## tokenizes: tokens

```
import[0,6] name[7,11] switch[12,18] name[19,23] string[24,29|25,28]="foo" ;[29,30] end=31
```

## parses: tree

```
undefined
```

## parses: errors

```
error[12,18]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:12)
```
