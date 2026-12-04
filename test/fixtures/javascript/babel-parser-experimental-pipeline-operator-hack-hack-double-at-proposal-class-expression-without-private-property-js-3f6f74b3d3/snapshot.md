## tokenizes: tokens

```
name[0,1] |[2,3] </>/<=/>=[3,4] class[5,10] {[11,12] name[13,24] ([25,26] )[26,27] {[28,29] this[30,34] .[34,35] name[35,36] =[37,38] error[39,39]:invalid-or-unexpected-token end=39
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
