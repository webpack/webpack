## tokenizes: tokens

```
export[0,6] name[7,11] {[12,13] name[14,17] }[18,19] name[20,24] string[25,33|26,32]="foobar" ;[33,34] end=35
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
