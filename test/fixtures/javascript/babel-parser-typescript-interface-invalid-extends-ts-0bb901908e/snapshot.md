## tokenizes: tokens

```
comment[0,39|2,39|0,2]// name[40,49] name[50,57] extends[58,65] ([66,67] name[67,70] .[70,71] name[71,74] )[74,75] ,[75,76] ([77,78] name[78,81] )[81,82] .[82,83] name[83,86] ,[86,87] name[88,91] [[91,92] name[92,95] ][95,96] ,[96,97] name[98,101] ?.[101,103] name[103,106] ,[106,107] name[108,111] !/~[111,112] .[112,113] name[113,116] ,[116,117] name[118,121] ([121,122] )[122,123] ,[123,124] import[125,131] .[131,132] name[132,136] {[137,138] }[138,139] end=140
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[40,49]:unexpected-reserved-word error[50,57]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'interface' is reserved (2:0)
```
