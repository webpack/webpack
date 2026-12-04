## tokenizes: tokens

```
name[0,4] name[5,8] {[9,10] }[10,11] name[12,15] name[16,19] ;[19,20] end=20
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
