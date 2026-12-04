## tokenizes: tokens

```
comment[0,21|2,21|0,2]// name[22,29] name[30,36] {[37,38] export[43,49] name[50,59] name[60,62] {[63,64] export[73,79] function[80,88] name[89,93] ([93,94] )[94,95] :[95,96] void[97,101] ;[101,102] export[111,117] function[118,126] name[127,136] ([136,137] )[137,138] :[138,139] void[140,144] ;[144,145] }[150,151] }[152,153] name[155,162] function[163,171] name[172,176] ([176,177] )[177,178] :[178,179] void[180,184] ;[184,185] name[186,193] function[194,202] name[203,212] ([212,213] )[213,214] :[214,215] void[216,220] ;[220,221] export[223,229] {[230,231] }[231,232] end=233
```

## parses: tree

```
undefined
```

## parses: errors

```
error[30,36]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (2:8)
```
