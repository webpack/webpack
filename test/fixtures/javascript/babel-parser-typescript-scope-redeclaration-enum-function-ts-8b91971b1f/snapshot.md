## tokenizes: tokens

```
name[0,4] name[5,8] {[9,10] }[10,11] function[12,20] name[21,24] ([24,25] )[25,26] {[27,28] }[28,29] end=29
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[0,4]:unexpected-reserved-word error[5,8]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'enum' is reserved (1:0)
```
