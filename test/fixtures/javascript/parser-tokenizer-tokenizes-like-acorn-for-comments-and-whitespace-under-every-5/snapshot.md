## tokenizes: tokens

```
name[0,1] comment[2,9|4,7|2,4]/* ++/--[10,12] </>/<=/>=[12,13] name[14,19] name[20,21] name[22,29] end=29
```

## parses: tree

```
undefined
```

## parses: errors

```
error[20,21]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:20)
```
