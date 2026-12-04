## tokenizes: tokens

```
name[0,3] name[4,5] ;[5,6] name[7,16] name[17,18] {[19,20] }[20,21] end=21
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[7,16]:unexpected-reserved-word error[17,18]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'interface' is reserved (2:0)
```
