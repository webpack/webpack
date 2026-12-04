## tokenizes: tokens

```
comment[0,9|2,9|0,2]// name[10,14] name[15,17] =[18,19] name[20,23] ;[23,24] name[25,29] name[30,32] =[33,34] name[35,40] ;[40,41] name[42,46] name[47,49] =[50,51] name[52,57] ;[57,58] comment[59,70|61,70|59,61]// name[71,75] name[76,78] =[79,80] void[81,85] ;[85,86] name[87,91] name[92,94] =[95,96] name[97,103] ;[103,104] name[105,109] name[110,112] =[113,114] name[115,121] ;[121,122] name[123,127] name[128,130] =[131,132] name[133,137] ;[137,138] name[139,143] name[144,146] =[147,148] name[149,156] ;[156,157] comment[158,185|160,185|158,160]// name[186,190] name[191,193] =[194,195] null[196,200] ;[200,201] name[202,206] name[207,210] =[211,212] string[213,215|214,214]="" ;[215,216] name[217,221] name[222,225] =[226,227] num[228,229] ;[229,230] name[231,235] name[236,239] =[240,241] true[242,246] ;[246,247] name[248,252] name[253,256] =[257,258] false[259,264] ;[264,265] end=266
```

## parses: tree

```
undefined
```

## parses: errors

```
error[15,17]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (2:5)
```
