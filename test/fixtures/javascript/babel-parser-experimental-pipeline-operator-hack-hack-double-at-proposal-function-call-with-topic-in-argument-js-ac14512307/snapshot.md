## tokenizes: tokens

```
name[0,5] |[6,7] </>/<=/>=[7,8] name[9,10] ([10,11] error[11,11]:invalid-or-unexpected-token end=11
```

## parses: tree

```
undefined
```

## parses: errors

```
error[7,8]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:7)
```
