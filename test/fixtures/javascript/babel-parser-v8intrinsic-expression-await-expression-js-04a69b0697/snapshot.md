## tokenizes: tokens

```
name[0,5] ([6,7] )[7,8] =>[9,11] {[12,13] name[14,19] %[20,21] name[21,35] ([35,36] string[36,40|37,39]="42" ,[40,41] num[42,44] )[44,45] }[46,47] end=48
```

## parses: tree

```
undefined
```

## parses: errors

```
error[20,21]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:20)
```
