## tokenizes: tokens

```
name[0,1] :[1,2] :[2,3] import[3,9] .[9,10] name[10,15] ([15,16] string[16,21|17,20]="foo" )[21,22] .[22,23] name[23,26] ;[26,27] end=28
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
