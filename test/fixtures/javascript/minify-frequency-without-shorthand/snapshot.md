## tokenizes: tokens

```
export[0,6] function[7,15] name[16,28] ([28,29] name[34,38] ,[38,39] name[44,48] ,[48,49] name[54,58] ,[58,59] name[64,68] ,[68,69] name[74,78] ,[78,79] name[84,88] ,[88,89] name[94,98] ,[98,99] name[104,108] ,[108,109] name[114,118] ,[118,119] name[124,129] ,[129,130] name[135,140] ,[140,141] name[146,151] ,[151,152] name[157,162] ,[162,163] name[168,173] ,[173,174] name[179,184] ,[184,185] name[190,195] ,[195,196] name[201,206] ,[206,207] name[212,217] ,[217,218] name[223,228] ,[228,229] name[234,239] ,[239,240] name[245,250] ,[250,251] name[256,261] ,[261,262] name[267,272] ,[272,273] name[278,283] ,[283,284] name[289,294] ,[294,295] name[300,305] ,[305,306] name[311,316] ,[316,317] name[322,327] ,[327,328] name[333,338] ,[338,339] name[344,349] ,[349,350] name[355,361] ,[361,362] name[367,373] ,[373,374] name[379,385] ,[385,386] name[391,397] ,[397,398] name[403,409] ,[409,410] name[415,421] ,[421,422] name[427,433] ,[433,434] name[439,445] ,[445,446] name[451,457] ,[457,458] name[463,470] ,[470,471] name[476,483] ,[483,484] name[489,496] ,[496,497] name[502,509] ,[509,510] name[515,522] ,[522,523] name[528,535] ,[535,536] name[541,548] ,[548,549] name[554,561] ,[561,562] name[567,574] ,[574,575] name[580,587] ,[587,588] name[593,600] ,[600,601] name[606,613] ,[613,614] name[619,626] ,[626,627] name[632,639] ,[639,640] name[645,652] ,[652,653] name[658,665] ,[665,666] name[671,678] ,[678,679] name[684,691] ,[691,692] name[697,704] ,[704,705] name[710,717] ,[717,718] name[723,730] )[731,732] {[733,734] name[739,746] .[746,747] name[747,750] ([750,751] name[760,764] ,[764,765] name[774,778] ,[778,779] name[788,792] ,[792,793] name[802,806] ,[806,807] name[816,820] ,[820,821] name[830,834] ,[834,835] name[844,848] ,[848,849] name[858,862] ,[862,863] name[872,876] ,[876,877] name[886,891] ,[891,892] name[901,906] ,[906,907] name[916,921] ,[921,922] name[931,936] ,[936,937] name[946,951] ,[951,952] name[961,966] ,[966,967] name[976,981] ,[981,982] name[991,996] ,[996,997] name[1006,1011] ,[1011,1012] name[1021,1026] ,[1026,1027] name[1036,1041] ,[1041,1042] name[1051,1056] ,[1056,1057] name[1066,1071] ,[1071,1072] name[1081,1086] ,[1086,1087] name[1096,1101] ,[1101,1102] name[1111,1116] ,[1116,1117] name[1126,1131] ,[1131,1132] name[1141,1146] ,[1146,1147] name[1156,1161] ,[1161,1162] name[1171,1176] ,[1176,1177] name[1186,1191] )[1196,1197] ;[1197,1198] }[1199,1200] end=1201
```

## parses: tree

```
Program[0,1201] sourceType="module"
  body: ExportNamedDeclaration[0,1200]
    declaration: FunctionDeclaration[7,1200]
      id: Identifier[16,28] name="logVariables"
      params[0]: Identifier[34,38] name="var1"
      params[1]: Identifier[44,48] name="var2"
      params[2]: Identifier[54,58] name="var3"
      params[3]: Identifier[64,68] name="var4"
      params[4]: Identifier[74,78] name="var5"
      params[5]: Identifier[84,88] name="var6"
      params[6]: Identifier[94,98] name="var7"
      params[7]: Identifier[104,108] name="var8"
      params[8]: Identifier[114,118] name="var9"
      params[9]: Identifier[124,129] name="var10"
      params[10]: Identifier[135,140] name="var11"
      params[11]: Identifier[146,151] name="var12"
      params[12]: Identifier[157,162] name="var13"
      params[13]: Identifier[168,173] name="var14"
      params[14]: Identifier[179,184] name="var15"
      params[15]: Identifier[190,195] name="var16"
      params[16]: Identifier[201,206] name="var17"
      params[17]: Identifier[212,217] name="var18"
      params[18]: Identifier[223,228] name="var19"
      params[19]: Identifier[234,239] name="var20"
      params[20]: Identifier[245,250] name="var21"
      params[21]: Identifier[256,261] name="var22"
      params[22]: Identifier[267,272] name="var23"
      params[23]: Identifier[278,283] name="var24"
      params[24]: Identifier[289,294] name="var25"
      params[25]: Identifier[300,305] name="var26"
      params[26]: Identifier[311,316] name="var27"
      params[27]: Identifier[322,327] name="var28"
      params[28]: Identifier[333,338] name="var29"
      params[29]: Identifier[344,349] name="var30"
      params[30]: Identifier[355,361] name="var101"
      params[31]: Identifier[367,373] name="var201"
      params[32]: Identifier[379,385] name="var301"
      params[33]: Identifier[391,397] name="var401"
      params[34]: Identifier[403,409] name="var501"
      params[35]: Identifier[415,421] name="var601"
      params[36]: Identifier[427,433] name="var701"
      params[37]: Identifier[439,445] name="var801"
      params[38]: Identifier[451,457] name="var901"
      params[39]: Identifier[463,470] name="var1001"
      params[40]: Identifier[476,483] name="var1101"
      params[41]: Identifier[489,496] name="var1201"
      params[42]: Identifier[502,509] name="var1301"
      params[43]: Identifier[515,522] name="var1401"
      params[44]: Identifier[528,535] name="var1501"
      params[45]: Identifier[541,548] name="var1601"
      params[46]: Identifier[554,561] name="var1701"
      params[47]: Identifier[567,574] name="var1801"
      params[48]: Identifier[580,587] name="var1901"
      params[49]: Identifier[593,600] name="var2001"
      params[50]: Identifier[606,613] name="var2101"
      params[51]: Identifier[619,626] name="var2201"
      params[52]: Identifier[632,639] name="var2301"
      params[53]: Identifier[645,652] name="var2401"
      params[54]: Identifier[658,665] name="var2501"
      params[55]: Identifier[671,678] name="var2601"
      params[56]: Identifier[684,691] name="var2701"
      params[57]: Identifier[697,704] name="var2801"
      params[58]: Identifier[710,717] name="var2901"
      params[59]: Identifier[723,730] name="var3001"
      body: BlockStatement[733,1200]
        body: ExpressionStatement[739,1198]
          expression: CallExpression[739,1197]
            callee: MemberExpression[739,750]
              object: Identifier[739,746] name="console"
              property: Identifier[747,750] name="log"
            arguments[0]: Identifier[760,764] name="var1"
            arguments[1]: Identifier[774,778] name="var2"
            arguments[2]: Identifier[788,792] name="var3"
            arguments[3]: Identifier[802,806] name="var4"
            arguments[4]: Identifier[816,820] name="var5"
            arguments[5]: Identifier[830,834] name="var6"
            arguments[6]: Identifier[844,848] name="var7"
            arguments[7]: Identifier[858,862] name="var8"
            arguments[8]: Identifier[872,876] name="var9"
            arguments[9]: Identifier[886,891] name="var10"
            arguments[10]: Identifier[901,906] name="var11"
            arguments[11]: Identifier[916,921] name="var12"
            arguments[12]: Identifier[931,936] name="var13"
            arguments[13]: Identifier[946,951] name="var14"
            arguments[14]: Identifier[961,966] name="var15"
            arguments[15]: Identifier[976,981] name="var16"
            arguments[16]: Identifier[991,996] name="var17"
            arguments[17]: Identifier[1006,1011] name="var18"
            arguments[18]: Identifier[1021,1026] name="var19"
            arguments[19]: Identifier[1036,1041] name="var20"
            arguments[20]: Identifier[1051,1056] name="var21"
            arguments[21]: Identifier[1066,1071] name="var22"
            arguments[22]: Identifier[1081,1086] name="var23"
            arguments[23]: Identifier[1096,1101] name="var24"
            arguments[24]: Identifier[1111,1116] name="var25"
            arguments[25]: Identifier[1126,1131] name="var26"
            arguments[26]: Identifier[1141,1146] name="var27"
            arguments[27]: Identifier[1156,1161] name="var28"
            arguments[28]: Identifier[1171,1176] name="var29"
            arguments[29]: Identifier[1186,1191] name="var30"
```

## prints {"mode":"beautify"}: code

```
export function logVariables(
  var1,
  var2,
  var3,
  var4,
  var5,
  var6,
  var7,
  var8,
  var9,
  var10,
  var11,
  var12,
  var13,
  var14,
  var15,
  var16,
  var17,
  var18,
  var19,
  var20,
  var21,
  var22,
  var23,
  var24,
  var25,
  var26,
  var27,
  var28,
  var29,
  var30,
  var101,
  var201,
  var301,
  var401,
  var501,
  var601,
  var701,
  var801,
  var901,
  var1001,
  var1101,
  var1201,
  var1301,
  var1401,
  var1501,
  var1601,
  var1701,
  var1801,
  var1901,
  var2001,
  var2101,
  var2201,
  var2301,
  var2401,
  var2501,
  var2601,
  var2701,
  var2801,
  var2901,
  var3001
) {
  console.log(
    var1,
    var2,
    var3,
    var4,
    var5,
    var6,
    var7,
    var8,
    var9,
    var10,
    var11,
    var12,
    var13,
    var14,
    var15,
    var16,
    var17,
    var18,
    var19,
    var20,
    var21,
    var22,
    var23,
    var24,
    var25,
    var26,
    var27,
    var28,
    var29,
    var30
  );
}
```

## prints {"mode":"minify"}: code

```
export function logVariables(var1,var2,var3,var4,var5,var6,var7,var8,var9,var10,var11,var12,var13,var14,var15,var16,var17,var18,var19,var20,var21,var22,var23,var24,var25,var26,var27,var28,var29,var30,var101,var201,var301,var401,var501,var601,var701,var801,var901,var1001,var1101,var1201,var1301,var1401,var1501,var1601,var1701,var1801,var1901,var2001,var2101,var2201,var2301,var2401,var2501,var2601,var2701,var2801,var2901,var3001){console.log(var1,var2,var3,var4,var5,var6,var7,var8,var9,var10,var11,var12,var13,var14,var15,var16,var17,var18,var19,var20,var21,var22,var23,var24,var25,var26,var27,var28,var29,var30)}
```

## prints {"compress":{"defaults":true,"toplevel":true,"passes":10},"mangle":{"reserved":["$"]},"mode":"minify","module":true,"sourceType":"module"}: code

```
export function logVariables(o,l,e,n,a,c,g,i,r,s,t,b,f,p,u,x,V,d,h,j,k,m,q,v,w,y,z,A,B,C,D,E,F,G,H,I,J,K,L,M,N,O,P,Q,R,S,T,U,W,X,Y,Z,_,oo,lo,eo,no,ao,co,go){console.log(o,l,e,n,a,c,g,i,r,s,t,b,f,p,u,x,V,d,h,j,k,m,q,v,w,y,z,A,B,C)}
```

## prints {"mode":"copy"}: code

```
export function logVariables(
    var1,
    var2,
    var3,
    var4,
    var5,
    var6,
    var7,
    var8,
    var9,
    var10,
    var11,
    var12,
    var13,
    var14,
    var15,
    var16,
    var17,
    var18,
    var19,
    var20,
    var21,
    var22,
    var23,
    var24,
    var25,
    var26,
    var27,
    var28,
    var29,
    var30,
    var101,
    var201,
    var301,
    var401,
    var501,
    var601,
    var701,
    var801,
    var901,
    var1001,
    var1101,
    var1201,
    var1301,
    var1401,
    var1501,
    var1601,
    var1701,
    var1801,
    var1901,
    var2001,
    var2101,
    var2201,
    var2301,
    var2401,
    var2501,
    var2601,
    var2701,
    var2801,
    var2901,
    var3001
) {
    console.log(
        var1,
        var2,
        var3,
        var4,
        var5,
        var6,
        var7,
        var8,
        var9,
        var10,
        var11,
        var12,
        var13,
        var14,
        var15,
        var16,
        var17,
        var18,
        var19,
        var20,
        var21,
        var22,
        var23,
        var24,
        var25,
        var26,
        var27,
        var28,
        var29,
        var30
    );
}

```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{"reserved":["$"]}}: code

```
export function logVariables(o,l,e,n,a,c,g,i,r,s,t,b,f,p,u,x,V,d,h,j,k,m,q,v,w,y,z,A,B,C,D,E,F,G,H,I,J,K,L,M,N,O,P,Q,R,S,T,U,W,X,Y,Z,_,oo,lo,eo,no,ao,co,go){console.log(o,l,e,n,a,c,g,i,r,s,t,b,f,p,u,x,V,d,h,j,k,m,q,v,w,y,z,A,B,C)}
```
