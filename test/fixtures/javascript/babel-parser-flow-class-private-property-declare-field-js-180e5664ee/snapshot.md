## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,19] privateId[20,24|21,24]="foo" }[25,26] end=27
```

## parses: tree

```
undefined
```

## parses: errors

```
error[20,24]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (2:10)
```
