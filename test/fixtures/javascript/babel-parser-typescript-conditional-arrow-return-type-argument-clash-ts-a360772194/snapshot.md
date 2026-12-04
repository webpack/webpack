## tokenizes: tokens

```
comment[0,57|2,57|0,2]// name[58,59] ?[60,61] ([62,63] name[63,64] ,[64,65] name[66,67] )[67,68] :[68,69] name[70,71] =>[72,74] name[75,76] :[77,78] name[79,80] ;[80,81] comment[82,147|84,147|82,84]// name[148,149] ?[150,151] ([152,153] name[153,154] ,[154,155] name[156,157] )[157,158] :[159,160] name[161,162] =>[163,165] name[166,167] ;[167,168] end=169
```

## parses: tree

```
undefined
```

## parses: errors

```
error[77,78]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (2:19)
```
