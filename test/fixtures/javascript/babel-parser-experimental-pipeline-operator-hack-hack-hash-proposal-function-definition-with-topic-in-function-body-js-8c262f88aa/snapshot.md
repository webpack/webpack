## tokenizes: tokens

```
name[0,1] |[2,3] </>/<=/>=[3,4] function[5,13] ([14,15] )[15,16] {[17,18] error[20,20]:invalid-or-unexpected-token end=20
```

## parses: tree

```
undefined
```

## parses: errors

```
error[3,4]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:3)
```
