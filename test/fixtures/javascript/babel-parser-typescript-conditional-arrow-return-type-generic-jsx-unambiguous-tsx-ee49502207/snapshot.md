## tokenizes: tokens

```
comment[0,76|2,76|0,2]// name[77,78] ?[79,80] name[81,86] </>/<=/>=[87,88] name[88,89] ,[89,90] </>/<=/>=[90,91] ([91,92] name[92,93] )[93,94] :[95,96] name[97,98] =>[99,101] name[102,103] ;[103,104] end=105
```

## parses: tree

```
undefined
```

## parses: errors

```
error[89,90]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (2:12)
```
