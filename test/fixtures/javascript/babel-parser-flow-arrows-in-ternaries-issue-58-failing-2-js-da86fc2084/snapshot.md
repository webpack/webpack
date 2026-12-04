## tokenizes: tokens

```
comment[0,46|2,46|0,2]// name[47,48] ?[49,50] </>/<=/>=[51,52] name[52,53] </>/<=/>=[53,54] ([54,55] name[55,56] =>[57,59] name[60,61] )[61,62] :[63,64] name[65,66] =>[67,69] ([70,71] name[71,72] )[72,73] :[74,75] name[76,77] =>[78,80] name[81,82] ;[82,83] end=83
```

## parses: tree

```
undefined
```

## parses: errors

```
error[51,52]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (2:4)
```
