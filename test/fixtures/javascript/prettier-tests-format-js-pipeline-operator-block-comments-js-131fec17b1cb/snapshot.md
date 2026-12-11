## tokenizes: tokens

```
name[0,32] |[33,34] </>/<=/>=[34,35] name[36,40] |[41,42] </>/<=/>=[42,43] name[44,48] comment[49,63|51,61|49,51]/* |[64,65] </>/<=/>=[65,66] name[67,71] comment[72,86|74,84|72,74]/* |[87,88] </>/<=/>=[88,89] name[90,119] |[120,121] </>/<=/>=[121,122] name[123,152] ;[152,153] end=154
```

## parses: tree

```
undefined
```

## parses: errors

```
error[34,35]:unexpected-token
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (2:1)
```
