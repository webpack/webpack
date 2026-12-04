## tokenizes: tokens

```
name[0,1] :[1,2] :[2,3] import[3,9] ([9,10] string[10,15|11,14]="foo" )[15,16] .[16,17] name[17,20] ;[20,21] end=22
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
