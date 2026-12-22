## tokenizes: tokens

```
function[0,8] name[9,16] ([16,17] name[19,20] ,[20,21] name[22,23] ,[23,24] name[25,26] ,[26,27] name[28,29] ,[29,30] name[31,32] ,[32,33] name[34,35] ,[35,36] name[37,38] ,[38,39] name[40,41] ,[41,42] name[43,44] ,[44,45] name[46,47] ,[47,48] name[49,50] ,[50,51] name[52,53] ,[53,54] name[55,56] ,[56,57] name[58,59] ,[59,60] name[61,62] ,[62,63] name[64,65] ,[65,66] name[67,68] ,[68,69] name[70,71] ,[71,72] name[73,74] ,[74,75] name[76,77] ,[77,78] name[79,80] ,[80,81] name[82,83] ,[83,84] name[85,86] ,[86,87] name[88,89] ,[89,90] name[91,92] ,[92,93] name[94,95] ,[95,96] name[98,99] ,[99,100] name[101,102] ,[102,103] name[104,105] ,[105,106] name[107,108] ,[108,109] name[110,111] ,[111,112] name[113,114] ,[114,115] name[116,117] ,[117,118] name[119,120] ,[120,121] name[122,123] ,[123,124] name[125,126] ,[126,127] name[128,129] ,[129,130] name[131,132] ,[132,133] name[134,135] ,[135,136] name[137,138] ,[138,139] name[140,141] ,[141,142] name[143,144] ,[144,145] name[146,147] ,[147,148] name[149,150] ,[150,151] name[152,153] ,[153,154] name[155,156] ,[156,157] name[158,159] ,[159,160] name[161,162] ,[162,163] name[164,165] ,[165,166] name[167,168] ,[168,169] name[170,171] ,[171,172] name[173,174] ,[174,175] name[177,182] ,[182,183] name[184,190] ,[190,191] name[192,196] )[197,198] {[199,200] return[202,208] [[209,210] name[210,211] ,[211,212] name[213,217] ([217,218] string[218,224|219,223]="last" )[224,225] ][225,226] .[226,227] name[227,230] ([230,231] name[231,236] =>[237,239] name[240,245] +/-[246,247] num[248,249] )[249,250] .[250,251] name[251,255] ([255,256] )[256,257] ;[257,258] }[259,260] name[261,268] .[268,269] name[269,272] ([272,273] name[273,280] ([280,281] ...[281,284] name[284,289] ([289,290] num[290,292] )[292,293] .[293,294] name[294,298] ([298,299] num[299,300] )[300,301] )[301,302] )[302,303] ;[303,304] end=305
```

## parses: tree

```
Program[0,305] sourceType="module"
  body[0]: FunctionDeclaration[0,260]
    id: Identifier[9,16] name="collect"
    params[0]: Identifier[19,20] name="a"
    params[1]: Identifier[22,23] name="b"
    params[2]: Identifier[25,26] name="c"
    params[3]: Identifier[28,29] name="d"
    params[4]: Identifier[31,32] name="e"
    params[5]: Identifier[34,35] name="f"
    params[6]: Identifier[37,38] name="g"
    params[7]: Identifier[40,41] name="h"
    params[8]: Identifier[43,44] name="i"
    params[9]: Identifier[46,47] name="j"
    params[10]: Identifier[49,50] name="k"
    params[11]: Identifier[52,53] name="l"
    params[12]: Identifier[55,56] name="m"
    params[13]: Identifier[58,59] name="n"
    params[14]: Identifier[61,62] name="o"
    params[15]: Identifier[64,65] name="p"
    params[16]: Identifier[67,68] name="q"
    params[17]: Identifier[70,71] name="r"
    params[18]: Identifier[73,74] name="s"
    params[19]: Identifier[76,77] name="t"
    params[20]: Identifier[79,80] name="u"
    params[21]: Identifier[82,83] name="v"
    params[22]: Identifier[85,86] name="w"
    params[23]: Identifier[88,89] name="x"
    params[24]: Identifier[91,92] name="y"
    params[25]: Identifier[94,95] name="z"
    params[26]: Identifier[98,99] name="A"
    params[27]: Identifier[101,102] name="B"
    params[28]: Identifier[104,105] name="C"
    params[29]: Identifier[107,108] name="D"
    params[30]: Identifier[110,111] name="E"
    params[31]: Identifier[113,114] name="F"
    params[32]: Identifier[116,117] name="G"
    params[33]: Identifier[119,120] name="H"
    params[34]: Identifier[122,123] name="I"
    params[35]: Identifier[125,126] name="J"
    params[36]: Identifier[128,129] name="K"
    params[37]: Identifier[131,132] name="L"
    params[38]: Identifier[134,135] name="M"
    params[39]: Identifier[137,138] name="N"
    params[40]: Identifier[140,141] name="O"
    params[41]: Identifier[143,144] name="P"
    params[42]: Identifier[146,147] name="Q"
    params[43]: Identifier[149,150] name="R"
    params[44]: Identifier[152,153] name="S"
    params[45]: Identifier[155,156] name="T"
    params[46]: Identifier[158,159] name="U"
    params[47]: Identifier[161,162] name="V"
    params[48]: Identifier[164,165] name="W"
    params[49]: Identifier[167,168] name="X"
    params[50]: Identifier[170,171] name="Y"
    params[51]: Identifier[173,174] name="Z"
    params[52]: Identifier[177,182] name="first"
    params[53]: Identifier[184,190] name="second"
    params[54]: Identifier[192,196] name="last"
    body: BlockStatement[199,260]
      body: ReturnStatement[202,258]
        argument: CallExpression[209,257]
          callee: MemberExpression[209,255]
            object: CallExpression[209,250]
              callee: MemberExpression[209,230]
                object: ArrayExpression[209,226]
                  elements[0]: Identifier[210,211] name="a"
                  elements[1]: CallExpression[213,225]
                    callee: Identifier[213,217] name="eval"
                    arguments: Literal[218,224] value="last" raw="\"last\""
                property: Identifier[227,230] name="map"
              arguments: ArrowFunctionExpression[231,249] expression
                params: Identifier[231,236] name="value"
                body: BinaryExpression[240,249] operator="+"
                  left: Identifier[240,245] name="value"
                  right: Literal[248,249] value=1 raw="1"
            property: Identifier[251,255] name="join"
  body[1]: ExpressionStatement[261,304]
    expression: CallExpression[261,303]
      callee: MemberExpression[261,272]
        object: Identifier[261,268] name="console"
        property: Identifier[269,272] name="log"
      arguments: CallExpression[273,302]
        callee: Identifier[273,280] name="collect"
        arguments: SpreadElement[281,301]
          argument: CallExpression[284,301]
            callee: MemberExpression[284,298]
              object: CallExpression[284,293]
                callee: Identifier[284,289] name="Array"
                arguments: Literal[290,292] value=55 raw="55"
              property: Identifier[294,298] name="fill"
            arguments: Literal[299,300] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function collect(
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
  first,
  second,
  last
) {
  return [a, eval("last")].map((value) => value + 1).join();
}
console.log(collect(...Array(55).fill(2)));
```

## prints {"mode":"minify"}: code

```
function collect(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,y,z,A,B,C,D,E,F,G,H,I,J,K,L,M,N,O,P,Q,R,S,T,U,V,W,X,Y,Z,first,second,last){return[a,eval("last")].map(value=>value+1).join()}console.log(collect(...Array(55).fill(2)));
```

## prints {"mode":"minify","compress":{},"mangle":{},"sourceType":"script","format":{"shorthand":true}}: code

```
function collect(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,y,z,A,B,C,D,E,F,G,H,I,J,K,L,M,N,O,P,Q,R,S,T,U,V,W,X,Y,Z,first,second,last){return[a,eval("last")].map(l=>l+1).join()}console.log(collect(...Array(55).fill(2)));
```

## prints {"mode":"copy"}: code

```
function collect(
	a, b, c, d, e, f, g, h, i, j, k, l, m, n, o, p, q, r, s, t, u, v, w, x, y, z,
	A, B, C, D, E, F, G, H, I, J, K, L, M, N, O, P, Q, R, S, T, U, V, W, X, Y, Z,
	first, second, last
) {
	return [a, eval("last")].map(value => value + 1).join();
}
console.log(collect(...Array(55).fill(2)));

```
