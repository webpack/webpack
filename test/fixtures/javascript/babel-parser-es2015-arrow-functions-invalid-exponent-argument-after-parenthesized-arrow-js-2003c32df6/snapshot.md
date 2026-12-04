## tokenizes: tokens

```
name[0,1] **[2,4] ([5,6] ([6,7] )[7,8] =>[9,11] {[12,13] }[13,14] )[14,15] **[16,18] name[19,20] =>[21,23] name[24,25] end=26
```

## parses: tree

```
undefined
```

## parses: errors

```
error[21,23]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:21)
```
