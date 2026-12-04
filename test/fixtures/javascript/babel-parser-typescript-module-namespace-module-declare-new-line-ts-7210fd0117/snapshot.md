## tokenizes: tokens

```
name[0,7] name[8,14] string[15,20|16,19]="foo" {[21,22] }[22,23] name[25,32] name[33,39] string[40,45|41,44]="bar" {[46,47] }[47,48] end=49
```

## parses: tree

```
undefined
```

## parses: errors

```
error[33,39]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (6:8)
```
