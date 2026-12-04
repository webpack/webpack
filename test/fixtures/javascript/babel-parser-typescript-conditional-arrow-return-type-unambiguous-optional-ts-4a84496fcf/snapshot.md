## tokenizes: tokens

```
comment[0,73|2,73|0,2]// comment[74,136|76,136|74,76]// name[137,138] ?[139,140] ([141,142] name[142,143] ?[143,144] )[144,145] =>[146,148] ([149,150] name[150,151] )[151,152] :[153,154] name[155,156] =>[157,159] name[160,161] ;[161,162] end=163
```

## parses: tree

```
undefined
```

## parses: errors

```
error[144,145]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (3:7)
```
