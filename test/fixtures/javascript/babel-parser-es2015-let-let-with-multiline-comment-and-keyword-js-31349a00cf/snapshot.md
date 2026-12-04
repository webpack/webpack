## tokenizes: tokens

```
name[0,3] comment[4,9|6,7|4,6]/* if[10,12] ([13,14] name[14,15] )[15,16] {[17,18] }[18,19] end=20
```

## parses: tree

```
undefined
```

## parses: errors

```
error[10,12]:unexpected-keyword
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected keyword 'if' (2:3)
```
