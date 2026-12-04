## tokenizes: tokens

```
name[0,4] name[5,8] =[9,10] name[11,19] name[20,21] ;[21,22] comment[24,32|26,32|24,26]// end=32
```

## parses: tree

```
undefined
```

## parses: errors

```
error[5,8]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:5)
```
