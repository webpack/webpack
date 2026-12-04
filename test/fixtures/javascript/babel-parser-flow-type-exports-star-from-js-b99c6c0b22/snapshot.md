## tokenizes: tokens

```
export[0,6] name[7,11] *[12,13] name[14,18] string[19,24|20,23]="foo" ;[24,25] end=26
```

## parses: tree

```
undefined
```

## parses: errors

```
error[7,11]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:7)
```
