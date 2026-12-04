## tokenizes: tokens

```
name[0,4] name[5,6] name[7,9] [[10,11] ][11,12] {[13,14] }[15,16] end=17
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
