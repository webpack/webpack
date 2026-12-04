## tokenizes: tokens

```
:[0,1] :[1,2] import[2,8] .[8,9] name[9,14] ([14,15] string[15,20|16,19]="foo" )[20,21] end=22
```

## parses: tree

```
undefined
```

## parses: errors

```
error[0,1]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:0)
```
