## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[14,15] )[15,16] {[16,17] var[18,21] name[22,23] =[24,25] ([26,27] name[27,28] </>/<=/>=[29,30] name[31,32] )[32,33] +/-[34,35] num[36,37] ,[37,38] name[39,40] =[41,42] ([43,44] num[44,45] <</>>/>>>[46,49] num[50,51] )[51,52] +/-[53,54] num[55,56] ,[56,57] name[58,59] =[60,61] ([62,63] num[63,64] +/-[65,66] string[67,70|68,69]="s" )[70,71] +/-[72,73] num[74,75] ,[75,76] name[77,78] =[79,80] ([81,82] num[82,84]=1n +/-[85,86] num[87,89]=1n )[89,90] +/-[91,92] num[93,95]=1n ,[95,96] name[97,98] =[99,100] ([101,102] num[102,103] +/-[104,105] num[106,107] )[107,108] +/-[109,110] num[111,112] ,[112,113] name[114,115] =[116,117] ([118,119] name[119,120] +/-[121,122] num[123,124] )[124,125] +/-[126,127] num[128,129] ,[129,130] name[131,132] =[133,134] ([135,136] num[136,138]=1n *[139,140] num[141,143]=1n )[143,144] +/-[145,146] num[147,149]=1n ,[149,150] name[151,152] =[153,154] ([155,156] num[156,157] *[158,159] num[160,161] )[161,162] +/-[163,164] num[165,166] ,[166,167] name[168,169] =[170,171] ([172,173] name[173,174] *[175,176] num[177,178] )[178,179] +/-[180,181] num[182,183] ,[183,184] name[185,186] =[187,188] null[189,193] +/-[194,195] num[196,197] ,[197,198] name[199,200] =[201,202] `[203,204] template[204,205] `[205,206] +/-[207,208] num[209,210] ,[210,211] name[212,213] =[214,215] num[216,217] +/-[218,219] ([220,221] ([221,222] ([222,223] ([223,224] num[224,225] +/-[226,227] num[228,229] )[229,230] +/-[231,232] num[233,234] )[234,235] +/-[236,237] num[238,239] )[239,240] +/-[241,242] num[243,244] )[244,245] ,[245,246] name[247,248] =[249,250] ([251,252] num[252,253] ,[253,254] regexp[255,258|256,257]=/r/ )[258,259] +/-[260,261] num[262,263] ,[263,264] name[265,266] =[267,268] ([269,270] name[270,271] ++/--[271,273] )[273,274] +/-[275,276] num[277,278] ,[278,279] name[280,281] =[282,283] +/-[284,285] ([285,286] +/-[286,287] num[287,289]=1n )[289,290] +/-[291,292] num[293,295]=1n ,[295,296] name[297,298] =[299,300] +/-[301,302] ([302,303] name[303,304] +/-[305,306] num[307,308] )[308,309] ,[309,310] name[311,312] =[313,314] num[315,316] +/-[317,318] ([319,320] ([320,321] ([321,322] num[322,323] +/-[324,325] num[326,327] )[327,328] +/-[329,330] num[331,332] )[332,333] +/-[334,335] num[336,337] )[337,338] ,[338,339] name[340,341] =[342,343] name[344,353] +/-[354,355] num[356,357] ,[357,358] name[359,360] =[361,362] ([363,364] name[364,365] ?[366,367] num[368,369] :[370,371] string[372,375|373,374]="s" )[375,376] +/-[377,378] num[379,380] ,[380,381] name[382,383] =[384,385] ([386,387] name[387,388] =[389,390] num[391,392] )[392,393] +/-[394,395] num[396,397] ,[397,398] name[399,400] =[401,402] ([403,404] name[404,405] _=[406,408] num[409,410] )[410,411] +/-[412,413] num[414,415] ,[415,416] name[417,418] =[419,420] +/-[421,422] string[422,425|423,424]="1" +/-[426,427] num[428,429] ,[429,430] name[431,433] =[434,435] +/-[436,437] ([437,438] num[438,439] +/-[440,441] string[442,444|443,443]="" .[444,445] name[445,451] )[451,452] +/-[453,454] num[455,456] ;[456,457] }[458,459] end=459
```

## parses: tree

```
Program[0,459] sourceType="module"
  body: FunctionDeclaration[0,459]
    id: Identifier[9,10] name="g"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[14,15] name="b"
    body: BlockStatement[16,459]
      body: VariableDeclaration[18,457] kind="var"
        declarations[0]: VariableDeclarator[22,37]
          id: Identifier[22,23] name="c"
          init: BinaryExpression[26,37] operator="-"
            left: BinaryExpression[27,32] operator="<"
              left: Identifier[27,28] name="a"
              right: Identifier[31,32] name="b"
            right: Literal[36,37] value=1 raw="1"
        declarations[1]: VariableDeclarator[39,56]
          id: Identifier[39,40] name="d"
          init: BinaryExpression[43,56] operator="-"
            left: BinaryExpression[44,51] operator=">>>"
              left: Literal[44,45] value=1 raw="1"
              right: Literal[50,51] value=0 raw="0"
            right: Literal[55,56] value=1 raw="1"
        declarations[2]: VariableDeclarator[58,75]
          id: Identifier[58,59] name="e"
          init: BinaryExpression[62,75] operator="-"
            left: BinaryExpression[63,70] operator="+"
              left: Literal[63,64] value=1 raw="1"
              right: Literal[67,70] value="s" raw="\"s\""
            right: Literal[74,75] value=1 raw="1"
        declarations[3]: VariableDeclarator[77,95]
          id: Identifier[77,78] name="h"
          init: BinaryExpression[81,95] operator="-"
            left: BinaryExpression[82,89] operator="+"
              left: Literal[82,84] value=1n raw="1n"
              right: Literal[87,89] value=1n raw="1n"
            right: Literal[93,95] value=1n raw="1n"
        declarations[4]: VariableDeclarator[97,112]
          id: Identifier[97,98] name="i"
          init: BinaryExpression[101,112] operator="-"
            left: BinaryExpression[102,107] operator="+"
              left: Literal[102,103] value=1 raw="1"
              right: Literal[106,107] value=2 raw="2"
            right: Literal[111,112] value=1 raw="1"
        declarations[5]: VariableDeclarator[114,129]
          id: Identifier[114,115] name="j"
          init: BinaryExpression[118,129] operator="-"
            left: BinaryExpression[119,124] operator="+"
              left: Identifier[119,120] name="a"
              right: Literal[123,124] value=1 raw="1"
            right: Literal[128,129] value=1 raw="1"
        declarations[6]: VariableDeclarator[131,149]
          id: Identifier[131,132] name="k"
          init: BinaryExpression[135,149] operator="-"
            left: BinaryExpression[136,143] operator="*"
              left: Literal[136,138] value=1n raw="1n"
              right: Literal[141,143] value=1n raw="1n"
            right: Literal[147,149] value=1n raw="1n"
        declarations[7]: VariableDeclarator[151,166]
          id: Identifier[151,152] name="l"
          init: BinaryExpression[155,166] operator="-"
            left: BinaryExpression[156,161] operator="*"
              left: Literal[156,157] value=1 raw="1"
              right: Literal[160,161] value=2 raw="2"
            right: Literal[165,166] value=1 raw="1"
        declarations[8]: VariableDeclarator[168,183]
          id: Identifier[168,169] name="m"
          init: BinaryExpression[172,183] operator="-"
            left: BinaryExpression[173,178] operator="*"
              left: Identifier[173,174] name="a"
              right: Literal[177,178] value=1 raw="1"
            right: Literal[182,183] value=1 raw="1"
        declarations[9]: VariableDeclarator[185,197]
          id: Identifier[185,186] name="n"
          init: BinaryExpression[189,197] operator="-"
            left: Literal[189,193] raw="null"
            right: Literal[196,197] value=1 raw="1"
        declarations[10]: VariableDeclarator[199,210]
          id: Identifier[199,200] name="w"
          init: BinaryExpression[203,210] operator="-"
            left: TemplateLiteral[203,206]
              quasis: TemplateElement[204,205] value={"raw":"x","cooked":"x"} tail
            right: Literal[209,210] value=1 raw="1"
        declarations[11]: VariableDeclarator[212,245]
          id: Identifier[212,213] name="x"
          init: BinaryExpression[216,245] operator="-"
            left: Literal[216,217] value=1 raw="1"
            right: BinaryExpression[221,244] operator="+"
              left: BinaryExpression[222,239] operator="+"
                left: BinaryExpression[223,234] operator="+"
                  left: BinaryExpression[224,229] operator="+"
                    left: Literal[224,225] value=1 raw="1"
                    right: Literal[228,229] value=1 raw="1"
                  right: Literal[233,234] value=1 raw="1"
                right: Literal[238,239] value=1 raw="1"
              right: Literal[243,244] value=1 raw="1"
        declarations[12]: VariableDeclarator[247,263]
          id: Identifier[247,248] name="o"
          init: BinaryExpression[251,263] operator="-"
            left: SequenceExpression[252,258]
              expressions[0]: Literal[252,253] value=0 raw="0"
              expressions[1]: Literal[255,258] raw="/r/"
            right: Literal[262,263] value=1 raw="1"
        declarations[13]: VariableDeclarator[265,278]
          id: Identifier[265,266] name="p"
          init: BinaryExpression[269,278] operator="-"
            left: UpdateExpression[270,273] operator="++"
              argument: Identifier[270,271] name="b"
            right: Literal[277,278] value=1 raw="1"
        declarations[14]: VariableDeclarator[280,295]
          id: Identifier[280,281] name="q"
          init: BinaryExpression[284,295] operator="-"
            left: UnaryExpression[284,290] prefix operator="-"
              argument: UnaryExpression[286,289] prefix operator="-"
                argument: Literal[287,289] value=1n raw="1n"
            right: Literal[293,295] value=1n raw="1n"
        declarations[15]: VariableDeclarator[297,309]
          id: Identifier[297,298] name="r"
          init: UnaryExpression[301,309] prefix operator="-"
            argument: BinaryExpression[303,308] operator="+"
              left: Identifier[303,304] name="a"
              right: Literal[307,308] value=1 raw="1"
        declarations[16]: VariableDeclarator[311,338]
          id: Identifier[311,312] name="s"
          init: BinaryExpression[315,338] operator="-"
            left: Literal[315,316] value=1 raw="1"
            right: BinaryExpression[320,337] operator="+"
              left: BinaryExpression[321,332] operator="+"
                left: BinaryExpression[322,327] operator="+"
                  left: Literal[322,323] value=1 raw="1"
                  right: Literal[326,327] value=1 raw="1"
                right: Literal[331,332] value=1 raw="1"
              right: Literal[336,337] value=1 raw="1"
        declarations[17]: VariableDeclarator[340,357]
          id: Identifier[340,341] name="t"
          init: BinaryExpression[344,357] operator="+"
            left: Identifier[344,353] name="undefined"
            right: Literal[356,357] value=1 raw="1"
        declarations[18]: VariableDeclarator[359,380]
          id: Identifier[359,360] name="u"
          init: BinaryExpression[363,380] operator="-"
            left: ConditionalExpression[364,375]
              test: Identifier[364,365] name="a"
              consequent: Literal[368,369] value=1 raw="1"
              alternate: Literal[372,375] value="s" raw="\"s\""
            right: Literal[379,380] value=1 raw="1"
        declarations[19]: VariableDeclarator[382,397]
          id: Identifier[382,383] name="v"
          init: BinaryExpression[386,397] operator="-"
            left: AssignmentExpression[387,392] operator="="
              left: Identifier[387,388] name="a"
              right: Literal[391,392] value=1 raw="1"
            right: Literal[396,397] value=1 raw="1"
        declarations[20]: VariableDeclarator[399,415]
          id: Identifier[399,400] name="y"
          init: BinaryExpression[403,415] operator="-"
            left: AssignmentExpression[404,410] operator="+="
              left: Identifier[404,405] name="a"
              right: Literal[409,410] value=1 raw="1"
            right: Literal[414,415] value=1 raw="1"
        declarations[21]: VariableDeclarator[417,429]
          id: Identifier[417,418] name="z"
          init: BinaryExpression[421,429] operator="-"
            left: UnaryExpression[421,425] prefix operator="-"
              argument: Literal[422,425] value="1" raw="\"1\""
            right: Literal[428,429] value=1 raw="1"
        declarations[22]: VariableDeclarator[431,456]
          id: Identifier[431,433] name="aa"
          init: BinaryExpression[436,456] operator="-"
            left: UnaryExpression[436,452] prefix operator="-"
              argument: BinaryExpression[438,451] operator="+"
                left: Literal[438,439] value=1 raw="1"
                right: MemberExpression[442,451]
                  object: Literal[442,444] raw="\"\""
                  property: Identifier[445,451] name="length"
            right: Literal[455,456] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function g(a, b) {
  var c = (a < b) - 1,
  d = (1 >>> 0) - 1,
  e = 1 + "s" - 1,
  h = 1n + 1n - 1n,
  i = 1 + 2 - 1,
  j = a + 1 - 1,
  k = 1n * 1n - 1n,
  l = 1 * 2 - 1,
  m = a * 1 - 1,
  n = null - 1,
  w = `x` - 1,
  x = 1 - (1 + 1 + 1 + 1 + 1),
  o = (0, /r/) - 1,
  p = b++ - 1,
  q = - -1n - 1n,
  r = -(a + 1),
  s = 1 - (1 + 1 + 1 + 1),
  t = undefined + 1,
  u = (a ? 1 : "s") - 1,
  v = (a = 1) - 1,
  y = (a += 1) - 1,
  z = -"1" - 1,
  aa = -(1 + "".length) - 1;
}
```

## prints {"mode":"minify"}: code

```
function g(a,b){var c=(a<b)-1,d=(1>>>0)-1,e=1+"s"-1,h=1n+1n-1n,i=1+2-1,j=a+1-1,k=1n*1n-1n,l=1*2-1,m=a*1-1,n=null-1,w=`x`-1,x=1-(1+1+1+1+1),o=(0,/r/)-1,p=b++-1,q=- -1n-1n,r=-(a+1),s=1-(1+1+1+1),t=undefined+1,u=(a?1:"s")-1,v=(a=1)-1,y=(a+=1)-1,z=-"1"-1,aa=-(1+"".length)-1}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function g(t,n){t<n,t+1-1,t*1,n++-1,-(t+1),(t?1:"s")-1,t=1,(t+=1)-1}
```

## prints {"mode":"copy"}: code

```
function g(a, b){ var c = (a < b) - 1, d = (1 >>> 0) - 1, e = (1 + "s") - 1, h = (1n + 1n) - 1n, i = (1 + 2) - 1, j = (a + 1) - 1, k = (1n * 1n) - 1n, l = (1 * 2) - 1, m = (a * 1) - 1, n = null - 1, w = `x` - 1, x = 1 - ((((1 + 1) + 1) + 1) + 1), o = (0, /r/) - 1, p = (b++) - 1, q = -(-1n) - 1n, r = -(a + 1), s = 1 - (((1 + 1) + 1) + 1), t = undefined + 1, u = (a ? 1 : "s") - 1, v = (a = 1) - 1, y = (a += 1) - 1, z = -"1" - 1, aa = -(1 + "".length) - 1; }
```
