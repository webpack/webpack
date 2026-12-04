## tokenizes: tokens

```
name[0,3] name[4,5] :[5,6] string[7,12|8,11]="foo" ;[12,13] end=14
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
