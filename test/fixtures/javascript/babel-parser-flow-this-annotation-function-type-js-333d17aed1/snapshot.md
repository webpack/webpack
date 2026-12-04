## tokenizes: tokens

```
name[0,4] name[5,6] =[7,8] ([9,10] this[10,14] :[15,16] name[17,23] ,[23,24] name[25,26] :[27,28] name[29,35] ,[35,36] name[37,38] :[39,40] name[41,47] )[47,48] =>[49,51] void[52,56] name[58,62] name[63,64] =[65,66] ([67,68] this[68,72] :[73,74] name[75,81] ,[81,82] ...[83,86] name[86,87] :[88,89] name[90,93] )[93,94] =>[95,97] void[98,102] name[104,108] name[109,110] =[111,112] ([113,114] this[114,118] :[119,120] name[121,127] )[127,128] =>[129,131] void[132,136] name[138,142] name[143,144] =[145,146] </>/<=/>=[147,148] name[148,149] </>/<=/>=[149,150] ([150,151] this[151,155] :[156,157] name[158,159] )[159,160] =>[161,163] void[164,168] end=169
```

## parses: tree

```
undefined
```

## parses: errors

```
error[5,6]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:5)
```
