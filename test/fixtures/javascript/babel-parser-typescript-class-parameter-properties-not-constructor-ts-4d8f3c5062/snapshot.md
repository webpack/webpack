## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[14,29] ([29,30] name[39,47] name[48,49] ,[49,50] name[59,65] name[66,68] :[68,69] name[70,76] ,[76,77] name[86,95] name[96,98] ?[98,99] ,[99,100] name[109,116] name[117,119] ?[119,120] :[120,121] name[122,128] ,[128,129] name[138,144] name[145,153] name[154,157] ,[157,158] comment[167,201|169,201|167,169]// name[210,218] name[219,220] =[221,222] num[223,224] ,[224,225] name[234,240] name[241,242] ?[242,243] :[243,244] name[245,251] =[252,253] num[254,255] )[255,256] {[257,258] }[258,259] }[260,261] end=262
```

## parses: tree

```
undefined
```

## parses: errors

```
error[48,49]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (3:17)
```
