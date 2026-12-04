## tokenizes: tokens

```
([0,1] ...[1,4] name[4,8] ,[8,9] )[9,10] =>[11,13] {[14,15] }[15,16] end=17
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[8,9]:rest-trailing-comma error[8,9]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Comma is not permitted after the rest element (1:8)
```
