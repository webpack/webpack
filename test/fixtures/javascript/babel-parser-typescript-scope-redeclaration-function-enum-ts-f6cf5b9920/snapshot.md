## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] )[13,14] {[15,16] }[16,17] name[18,22] name[23,26] {[27,28] }[28,29] end=29
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[18,22]:unexpected-reserved-word error[23,26]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'enum' is reserved (2:0)
```
