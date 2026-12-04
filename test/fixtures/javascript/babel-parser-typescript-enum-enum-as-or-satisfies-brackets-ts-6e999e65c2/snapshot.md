## tokenizes: tokens

```
name[0,4] name[5,7] {[8,9] }[9,10] name[11,15] name[16,25] {[26,27] }[27,28] end=29
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[0,4]:unexpected-reserved-word error[5,7]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'enum' is reserved (1:0)
```
