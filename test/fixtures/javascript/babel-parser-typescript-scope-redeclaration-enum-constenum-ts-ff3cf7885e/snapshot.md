## tokenizes: tokens

```
name[0,4] name[5,6] {[7,8] }[8,9] const[10,15] name[16,20] name[21,22] {[23,24] }[24,25] end=25
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[0,4]:unexpected-reserved-word error[5,6]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'enum' is reserved (1:0)
```
