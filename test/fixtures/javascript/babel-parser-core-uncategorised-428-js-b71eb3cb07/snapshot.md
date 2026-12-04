## tokenizes: tokens

```
new[0,3] name[4,5] ([5,6] )[6,7] .[7,8] string[8,11|9,10]="s" end=11
```

## parses: tree

```
undefined
```

## parses: errors

```
error[8,11]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:8)
```
