## tokenizes: tokens

```
name[0,9] name[10,11] {[12,13] error[16,16]:invalid-or-unexpected-token end=16
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[0,9]:unexpected-reserved-word error[10,11]:unexpected-token
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'interface' is reserved (1:0)
```
