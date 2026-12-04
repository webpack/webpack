## tokenizes: tokens

```
name[0,4] ?[7,8] ([9,10] name[10,11] :[11,12] name[13,14] )[14,15] :[15,16] name[17,18] =>[19,21] name[22,23] :[26,27] name[28,29] end=29
```

## parses: tree

```
undefined
```

## parses: errors

```
error[11,12]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (2:6)
```
