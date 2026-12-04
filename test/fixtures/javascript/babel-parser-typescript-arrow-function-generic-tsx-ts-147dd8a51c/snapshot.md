## tokenizes: tokens

```
comment[0,56|2,56|0,2]// </>/<=/>=[57,58] name[58,59] </>/<=/>=[59,60] ([60,61] name[61,62] :[62,63] name[64,65] )[65,66] :[66,67] name[68,69] =>[70,72] name[73,74] ;[74,75] </>/<=/>=[77,78] name[78,79] ,[79,80] </>/<=/>=[80,81] ([81,82] name[82,83] :[83,84] name[85,86] )[86,87] :[87,88] name[89,90] =>[91,93] name[94,95] ;[95,96] end=97
```

## parses: tree

```
undefined
```

## parses: errors

```
error[57,58]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (2:0)
```
