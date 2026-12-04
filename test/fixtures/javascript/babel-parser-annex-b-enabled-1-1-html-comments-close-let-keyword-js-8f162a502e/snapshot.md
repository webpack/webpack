## tokenizes: tokens

```
name[0,3] comment[4,9|6,7|4,6]/* ++/--[10,12] </>/<=/>=[12,13] name[14,15] if[16,18] ([19,20] name[20,21] )[21,22] {[23,24] }[24,25] end=26
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[0,3]:unexpected-reserved-word error[12,13]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'let' is reserved (1:0)
```
