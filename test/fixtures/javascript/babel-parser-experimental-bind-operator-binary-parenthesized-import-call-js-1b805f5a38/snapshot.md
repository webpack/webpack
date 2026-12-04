## tokenizes: tokens

```
name[0,1] :[1,2] :[2,3] ([3,4] import[4,10] ([10,11] string[11,16|12,15]="foo" )[16,17] )[17,18] end=19
```

## parses: tree

```
undefined
```

## parses: errors

```
error[2,3]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:2)
```
