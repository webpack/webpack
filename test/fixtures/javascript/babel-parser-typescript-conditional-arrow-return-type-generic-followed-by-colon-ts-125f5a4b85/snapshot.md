## tokenizes: tokens

```
comment[0,64|2,64|0,2]// name[65,66] ?[67,68] name[69,70] ?[71,72] </>/<=/>=[73,74] name[74,75] </>/<=/>=[75,76] ([76,77] name[77,78] )[78,79] :[80,81] name[82,83] =>[84,86] name[87,88] :[89,90] name[91,92] ;[92,93] end=94
```

## parses: tree

```
undefined
```

## parses: errors

```
error[73,74]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (2:8)
```
