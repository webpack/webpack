## tokenizes: tokens

```
name[0,3] :[3,4] name[5,8] name[9,12] ;[12,13] end=14
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[5,8]:unexpected-reserved-word error[9,12]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'let' is reserved (1:5)
```
