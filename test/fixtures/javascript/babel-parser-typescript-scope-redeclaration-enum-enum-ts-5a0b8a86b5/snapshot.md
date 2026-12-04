## tokenizes: tokens

```
name[0,4] name[5,8] {[9,10] }[10,11] name[12,16] name[17,20] {[21,22] }[22,23] end=23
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
