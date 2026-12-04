## tokenizes: tokens

```
name[0,7] name[8,14] string[15,25|16,24]="./a/b.js" {[26,27] }[27,28] end=28
```

## parses: tree

```
undefined
```

## parses: errors

```
error[8,14]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:8)
```
