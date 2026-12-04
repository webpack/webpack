## tokenizes: tokens

```
name[0,4] name[5,6] =[7,8] ([9,10] {[10,11] name[12,15] :[15,16] name[17,23] }[24,25] )[25,26] [[26,27] string[27,32|28,31]="foo" ][32,33] ;[33,34] end=35
```

## parses: tree

```
undefined
```

## parses: errors

```
error[5,6]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:5)
```
