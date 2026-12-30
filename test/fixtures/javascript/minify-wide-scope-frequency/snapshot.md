## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[14,15] ,[15,16] name[17,18] ,[18,19] name[20,21] ,[21,22] name[23,24] ,[24,25] name[26,27] ,[27,28] name[29,30] ,[30,31] name[32,33] ,[33,34] name[35,36] ,[36,37] name[38,39] ,[39,40] name[41,42] ,[42,43] name[44,45] ,[45,46] name[47,48] ,[48,49] name[50,51] ,[51,52] name[53,54] ,[54,55] name[56,57] ,[57,58] name[59,60] ,[60,61] name[62,63] ,[63,64] name[65,66] ,[66,67] name[68,69] ,[69,70] name[71,72] ,[72,73] name[74,75] ,[75,76] name[77,78] ,[78,79] name[80,81] ,[81,82] name[83,84] ,[84,85] name[86,87] ,[87,88] name[89,90] ,[90,91] name[92,93] ,[93,94] name[95,96] ,[96,97] name[98,99] ,[99,100] name[101,102] ,[102,103] name[104,105] ,[105,106] name[107,108] ,[108,109] name[110,111] ,[111,112] name[113,114] ,[114,115] name[116,117] ,[117,118] name[119,120] ,[120,121] name[122,123] ,[123,124] name[125,126] ,[126,127] name[128,129] ,[129,130] name[131,132] ,[132,133] name[134,135] ,[135,136] name[137,138] ,[138,139] name[140,141] ,[141,142] name[143,144] ,[144,145] name[146,147] ,[147,148] name[149,150] ,[150,151] name[152,153] ,[153,154] name[155,156] ,[156,157] name[158,159] ,[159,160] name[161,162] ,[162,163] name[164,165] ,[165,166] name[167,168] ,[168,169] name[170,171] ,[171,172] name[173,175] )[175,176] {[177,178] return[180,186] [[187,188] name[188,189] ,[189,190] name[191,192] ,[192,193] name[194,195] ,[195,196] name[197,198] ,[198,199] name[200,201] ,[201,202] name[203,204] ,[204,205] name[206,207] ,[207,208] name[209,210] ,[210,211] name[212,213] ,[213,214] name[215,216] ,[216,217] name[218,219] ,[219,220] name[221,222] ,[222,223] name[224,225] ,[225,226] name[227,228] ,[228,229] name[230,231] ,[231,232] name[233,234] ,[234,235] name[236,237] ,[237,238] name[239,240] ,[240,241] name[242,243] ,[243,244] name[245,246] ,[246,247] name[248,249] ,[249,250] name[251,252] ,[252,253] name[254,255] ,[255,256] name[257,258] ,[258,259] name[260,261] ,[261,262] name[263,264] ,[264,265] name[266,267] ,[267,268] name[269,270] ,[270,271] name[272,273] ,[273,274] name[275,276] ,[276,277] name[278,279] ,[279,280] name[281,282] ,[282,283] name[284,285] ,[285,286] name[287,288] ,[288,289] name[290,291] ,[291,292] name[293,294] ,[294,295] name[296,297] ,[297,298] name[299,300] ,[300,301] name[302,303] ,[303,304] name[305,306] ,[306,307] name[308,309] ,[309,310] name[311,312] ,[312,313] name[314,315] ,[315,316] name[317,318] ,[318,319] name[320,321] ,[321,322] name[323,324] ,[324,325] name[326,327] ,[327,328] name[329,330] ,[330,331] name[332,333] ,[333,334] name[335,336] ,[336,337] name[338,339] ,[339,340] name[341,342] ,[342,343] name[344,345] ,[345,346] name[347,348] ,[348,349] name[350,352] ][352,353] ;[353,354] }[355,356] name[357,364] .[364,365] name[365,368] ([368,369] name[369,370] ([370,371] num[371,372] ,[372,373] num[374,375] )[375,376] .[376,377] name[377,381] ([381,382] string[382,385|383,384]="," )[385,386] ,[386,387] name[388,389] ([389,390] num[390,391] )[391,392] .[392,393] name[393,399] )[399,400] ;[400,401] end=402
```

## parses: tree

```
Program[0,402] sourceType="module"
  body[0]: FunctionDeclaration[0,356]
    id: Identifier[9,10] name="e"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[14,15] name="b"
    params[2]: Identifier[17,18] name="c"
    params[3]: Identifier[20,21] name="d"
    params[4]: Identifier[23,24] name="e"
    params[5]: Identifier[26,27] name="f"
    params[6]: Identifier[29,30] name="g"
    params[7]: Identifier[32,33] name="h"
    params[8]: Identifier[35,36] name="i"
    params[9]: Identifier[38,39] name="j"
    params[10]: Identifier[41,42] name="k"
    params[11]: Identifier[44,45] name="l"
    params[12]: Identifier[47,48] name="m"
    params[13]: Identifier[50,51] name="n"
    params[14]: Identifier[53,54] name="o"
    params[15]: Identifier[56,57] name="p"
    params[16]: Identifier[59,60] name="q"
    params[17]: Identifier[62,63] name="r"
    params[18]: Identifier[65,66] name="s"
    params[19]: Identifier[68,69] name="t"
    params[20]: Identifier[71,72] name="u"
    params[21]: Identifier[74,75] name="v"
    params[22]: Identifier[77,78] name="w"
    params[23]: Identifier[80,81] name="x"
    params[24]: Identifier[83,84] name="y"
    params[25]: Identifier[86,87] name="z"
    params[26]: Identifier[89,90] name="A"
    params[27]: Identifier[92,93] name="B"
    params[28]: Identifier[95,96] name="C"
    params[29]: Identifier[98,99] name="D"
    params[30]: Identifier[101,102] name="E"
    params[31]: Identifier[104,105] name="F"
    params[32]: Identifier[107,108] name="G"
    params[33]: Identifier[110,111] name="H"
    params[34]: Identifier[113,114] name="I"
    params[35]: Identifier[116,117] name="J"
    params[36]: Identifier[119,120] name="K"
    params[37]: Identifier[122,123] name="L"
    params[38]: Identifier[125,126] name="M"
    params[39]: Identifier[128,129] name="N"
    params[40]: Identifier[131,132] name="O"
    params[41]: Identifier[134,135] name="P"
    params[42]: Identifier[137,138] name="Q"
    params[43]: Identifier[140,141] name="R"
    params[44]: Identifier[143,144] name="S"
    params[45]: Identifier[146,147] name="T"
    params[46]: Identifier[149,150] name="U"
    params[47]: Identifier[152,153] name="V"
    params[48]: Identifier[155,156] name="W"
    params[49]: Identifier[158,159] name="X"
    params[50]: Identifier[161,162] name="Y"
    params[51]: Identifier[164,165] name="Z"
    params[52]: Identifier[167,168] name="$"
    params[53]: Identifier[170,171] name="_"
    params[54]: Identifier[173,175] name="ee"
    body: BlockStatement[177,356]
      body: ReturnStatement[180,354]
        argument: ArrayExpression[187,353]
          elements[0]: Identifier[188,189] name="a"
          elements[1]: Identifier[191,192] name="b"
          elements[2]: Identifier[194,195] name="c"
          elements[3]: Identifier[197,198] name="d"
          elements[4]: Identifier[200,201] name="e"
          elements[5]: Identifier[203,204] name="f"
          elements[6]: Identifier[206,207] name="g"
          elements[7]: Identifier[209,210] name="h"
          elements[8]: Identifier[212,213] name="i"
          elements[9]: Identifier[215,216] name="j"
          elements[10]: Identifier[218,219] name="k"
          elements[11]: Identifier[221,222] name="l"
          elements[12]: Identifier[224,225] name="m"
          elements[13]: Identifier[227,228] name="n"
          elements[14]: Identifier[230,231] name="o"
          elements[15]: Identifier[233,234] name="p"
          elements[16]: Identifier[236,237] name="q"
          elements[17]: Identifier[239,240] name="r"
          elements[18]: Identifier[242,243] name="s"
          elements[19]: Identifier[245,246] name="t"
          elements[20]: Identifier[248,249] name="u"
          elements[21]: Identifier[251,252] name="v"
          elements[22]: Identifier[254,255] name="w"
          elements[23]: Identifier[257,258] name="x"
          elements[24]: Identifier[260,261] name="y"
          elements[25]: Identifier[263,264] name="z"
          elements[26]: Identifier[266,267] name="A"
          elements[27]: Identifier[269,270] name="B"
          elements[28]: Identifier[272,273] name="C"
          elements[29]: Identifier[275,276] name="D"
          elements[30]: Identifier[278,279] name="E"
          elements[31]: Identifier[281,282] name="F"
          elements[32]: Identifier[284,285] name="G"
          elements[33]: Identifier[287,288] name="H"
          elements[34]: Identifier[290,291] name="I"
          elements[35]: Identifier[293,294] name="J"
          elements[36]: Identifier[296,297] name="K"
          elements[37]: Identifier[299,300] name="L"
          elements[38]: Identifier[302,303] name="M"
          elements[39]: Identifier[305,306] name="N"
          elements[40]: Identifier[308,309] name="O"
          elements[41]: Identifier[311,312] name="P"
          elements[42]: Identifier[314,315] name="Q"
          elements[43]: Identifier[317,318] name="R"
          elements[44]: Identifier[320,321] name="S"
          elements[45]: Identifier[323,324] name="T"
          elements[46]: Identifier[326,327] name="U"
          elements[47]: Identifier[329,330] name="V"
          elements[48]: Identifier[332,333] name="W"
          elements[49]: Identifier[335,336] name="X"
          elements[50]: Identifier[338,339] name="Y"
          elements[51]: Identifier[341,342] name="Z"
          elements[52]: Identifier[344,345] name="$"
          elements[53]: Identifier[347,348] name="_"
          elements[54]: Identifier[350,352] name="ee"
  body[1]: ExpressionStatement[357,401]
    expression: CallExpression[357,400]
      callee: MemberExpression[357,368]
        object: Identifier[357,364] name="console"
        property: Identifier[365,368] name="log"
      arguments[0]: CallExpression[369,386]
        callee: MemberExpression[369,381]
          object: CallExpression[369,376]
            callee: Identifier[369,370] name="e"
            arguments[0]: Literal[371,372] value=1 raw="1"
            arguments[1]: Literal[374,375] value=2 raw="2"
          property: Identifier[377,381] name="join"
        arguments: Literal[382,385] value="," raw="\",\""
      arguments[1]: MemberExpression[388,399]
        object: CallExpression[388,392]
          callee: Identifier[388,389] name="e"
          arguments: Literal[390,391] value=3 raw="3"
        property: Identifier[393,399] name="length"
```

## prints {"mode":"beautify"}: code

```
function e(
  a,
  b,
  c,
  d,
  e,
  f,
  g,
  h,
  i,
  j,
  k,
  l,
  m,
  n,
  o,
  p,
  q,
  r,
  s,
  t,
  u,
  v,
  w,
  x,
  y,
  z,
  A,
  B,
  C,
  D,
  E,
  F,
  G,
  H,
  I,
  J,
  K,
  L,
  M,
  N,
  O,
  P,
  Q,
  R,
  S,
  T,
  U,
  V,
  W,
  X,
  Y,
  Z,
  $,
  _,
  ee
) {
  return [
    a,
    b,
    c,
    d,
    e,
    f,
    g,
    h,
    i,
    j,
    k,
    l,
    m,
    n,
    o,
    p,
    q,
    r,
    s,
    t,
    u,
    v,
    w,
    x,
    y,
    z,
    A,
    B,
    C,
    D,
    E,
    F,
    G,
    H,
    I,
    J,
    K,
    L,
    M,
    N,
    O,
    P,
    Q,
    R,
    S,
    T,
    U,
    V,
    W,
    X,
    Y,
    Z,
    $,
    _,
    ee
  ];
}
console.log(e(1, 2).join(","), e(3).length);
```

## prints {"mode":"minify"}: code

```
function e(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,y,z,A,B,C,D,E,F,G,H,I,J,K,L,M,N,O,P,Q,R,S,T,U,V,W,X,Y,Z,$,_,ee){return[a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,y,z,A,B,C,D,E,F,G,H,I,J,K,L,M,N,O,P,Q,R,S,T,U,V,W,X,Y,Z,$,_,ee]}console.log(e(1,2).join(","),e(3).length);
```

## prints {"mode":"minify","compress":{"defaults":false},"mangle":true,"format":{"shorthand":true}}: code

```
function e(e,o,l,n,g,c,h,i,j,s,t,a,b,d,f,k,m,p,q,r,u,v,w,x,y,z,A,B,C,D,E,F,G,H,I,J,K,L,M,N,O,P,Q,R,S,T,U,V,W,X,Y,Z,$,_,ee){return[e,o,l,n,g,c,h,i,j,s,t,a,b,d,f,k,m,p,q,r,u,v,w,x,y,z,A,B,C,D,E,F,G,H,I,J,K,L,M,N,O,P,Q,R,S,T,U,V,W,X,Y,Z,$,_,ee]}console.log(e(1,2).join(","),e(3).length);
```

## prints {"mode":"copy"}: code

```
function e(a, b, c, d, e, f, g, h, i, j, k, l, m, n, o, p, q, r, s, t, u, v, w, x, y, z, A, B, C, D, E, F, G, H, I, J, K, L, M, N, O, P, Q, R, S, T, U, V, W, X, Y, Z, $, _, ee) {
	return [a, b, c, d, e, f, g, h, i, j, k, l, m, n, o, p, q, r, s, t, u, v, w, x, y, z, A, B, C, D, E, F, G, H, I, J, K, L, M, N, O, P, Q, R, S, T, U, V, W, X, Y, Z, $, _, ee];
}
console.log(e(1, 2).join(","), e(3).length);

```
