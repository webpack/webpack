## tokenizes: tokens

```
name[0,4] name[5,8] =[9,10] name[11,20] [[20,21] string[21,26|22,25]="foo" ][26,27] ;[27,28] end=30
```

## parses: tree

```
undefined
```

## parses: errors

```
error[5,8]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:5)
```
