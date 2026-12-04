## tokenizes: tokens

```
name[0,5] function[6,14] name[15,17] ([18,19] )[19,20] {[21,22] name[25,30] |[31,32] </>/<=/>=[32,33] do[34,36] {[37,38] for[39,42] name[43,48] ([49,50] const[50,55] name[56,57] name[58,60] name[61,69] )[69,70] error[71,71]:invalid-or-unexpected-token end=71
```

## parses: tree

```
undefined
```

## parses: errors

```
error[32,33]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (2:9)
```
