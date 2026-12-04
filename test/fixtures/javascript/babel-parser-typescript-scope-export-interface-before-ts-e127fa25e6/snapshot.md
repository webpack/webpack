## tokenizes: tokens

```
export[0,6] {[7,8] name[9,10] }[11,12] ;[12,13] name[14,23] name[24,25] {[26,27] }[27,28] end=28
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[14,23]:unexpected-reserved-word error[24,25]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'interface' is reserved (2:0)
```
