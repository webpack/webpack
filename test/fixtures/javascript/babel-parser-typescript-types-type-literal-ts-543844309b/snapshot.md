## tokenizes: tokens

```
name[0,3] name[4,7] :[7,8] {[9,10] name[11,12] :[12,13] name[14,20] }[21,22] ;[22,23] comment[24,120|26,120|24,26]// end=121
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
