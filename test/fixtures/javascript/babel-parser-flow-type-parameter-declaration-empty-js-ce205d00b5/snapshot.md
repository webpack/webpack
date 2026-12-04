## tokenizes: tokens

```
comment[0,60|2,60|0,2]// name[61,65] name[66,69] </>/<=/>=[69,70] </>/<=/>=[70,71] =[72,73] name[74,80] ;[80,81] end=82
```

## parses: tree

```
undefined
```

## parses: errors

```
error[66,69]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (2:5)
```
