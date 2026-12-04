## tokenizes: tokens

```
name[0,4] name[5,6] {[7,8] }[8,9] name[10,14] name[15,16] =[17,18] name[19,25] ;[25,26] end=27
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
