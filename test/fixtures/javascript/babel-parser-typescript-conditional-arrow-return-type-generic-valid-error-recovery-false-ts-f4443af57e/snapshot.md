## tokenizes: tokens

```
comment[0,71|2,71|0,2]// name[72,73] ?[74,75] </>/<=/>=[76,77] name[77,78] </>/<=/>=[78,79] ([79,80] name[80,81] ,[81,82] name[83,84] )[84,85] :[86,87] name[88,89] =>[90,92] name[93,94] ;[94,95] name[96,97] ?[98,99] name[100,105] </>/<=/>=[105,106] name[106,107] </>/<=/>=[107,108] ([108,109] name[109,110] ,[110,111] name[112,113] )[113,114] :[115,116] name[117,118] =>[119,121] name[122,123] ;[123,124] end=125
```

## parses: tree

```
undefined
```

## parses: errors

```
error[76,77]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (2:4)
```
