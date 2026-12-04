## tokenizes: tokens

```
class[0,5] name[6,9] {[10,11] privateId[14,16|15,16]="x" privateId[17,19|18,19]="y" }[20,21] end=22
```

## parses: tree

```
undefined
```

## parses: errors

```
error[17,19]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (2:5)
```
