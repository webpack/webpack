## tokenizes: tokens

```
name[0,3] name[4,7] ;[7,8] name[9,13] name[14,17] {[18,19] }[19,20] end=20
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[9,13]:unexpected-reserved-word error[14,17]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'enum' is reserved (2:0)
```
