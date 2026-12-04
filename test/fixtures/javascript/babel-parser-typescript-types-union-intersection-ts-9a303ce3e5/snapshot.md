## tokenizes: tokens

```
name[0,3] name[4,9] :[9,10] name[11,17] |[18,19] null[20,24] |[25,26] name[27,36] ;[36,37] name[38,41] name[42,54] :[54,55] name[56,62] &[63,64] name[65,71] ;[71,72] name[73,76] name[77,88] :[88,89] name[90,96] |[97,98] name[99,105] &[106,107] name[108,115] ;[115,116] name[117,120] name[121,132] :[132,133] name[134,140] &[141,142] name[143,149] |[150,151] name[152,159] ;[159,160] name[162,166] name[167,168] =[169,170] name[171,177] |[178,179] name[180,186] name[187,191] name[192,193] =[194,195] name[196,202] &[203,204] name[205,211] name[212,216] name[217,218] =[219,220] |[221,222] name[223,229] |[230,231] name[232,238] name[239,243] name[244,245] =[246,247] &[248,249] name[250,256] &[257,258] name[259,265] name[266,270] name[271,272] =[273,274] |[275,276] name[277,283] name[284,288] name[289,290] =[291,292] &[293,294] name[295,301] end=302
```

## parses: tree

```
undefined
```

## parses: errors

```
error[9,10]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:9)
```
