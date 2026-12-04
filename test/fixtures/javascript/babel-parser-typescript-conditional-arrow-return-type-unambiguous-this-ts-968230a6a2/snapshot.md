## tokenizes: tokens

```
comment[0,78|2,78|0,2]// comment[79,141|81,141|79,81]// name[142,143] ?[144,145] ([146,147] this[147,151] :[151,152] name[153,154] )[154,155] =>[156,158] ([159,160] name[160,161] )[161,162] :[163,164] name[165,166] =>[167,169] name[170,171] ;[171,172] end=173
```

## parses: tree

```
undefined
```

## parses: errors

```
error[151,152]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (3:9)
```
